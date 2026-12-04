import type { Topic } from '@/types/content';

export const javaSpringCoreTxTopic: Topic = {
  id: 'java-spring-core-tx',
  order: 10,
  subject: 'java',
  category: 'java-spring',
  title: 'Spring 핵심 원리와 트랜잭션',
  titleEn: 'Spring IoC/DI, Bean Scope, AOP Proxy Self-Invocation & @Transactional',
  summary:
    'IoC/DI 생성자 주입 원칙, Singleton 빈의 무상태성, JDK/CGLIB AOP 프록시의 Self-Invocation(내부 호출) 한계, 그리고 @Transactional 전파(REQUIRED vs REQUIRES_NEW)·롤백 규칙·격리 수준을 정리합니다.',
  tags: ['생성자 주입', 'Singleton 스코프', 'AOP 프록시', 'Self-Invocation', '@Transactional'],
  theory: {
    overview:
      'Spring 프레임워크는 객체 생성과 의존성 연결의 제어권을 컨테이너(IoC Container)로 넘기고, 공통 관심사(트랜잭션·보안·캐시)를 프록시 기반 AOP로 깔끔하게 분리합니다. 하지만 프록시 메커니즘(CGLIB vs JDK Dynamic Proxy)의 **Self-Invocation 한계**나 `@Transactional`의 **Checked Exception 미롤백 기본값**, **Singleton 가변 필드 오염**을 이해하지 못하면 운영 환경에서 데이터 정합성 장애가 발생합니다.',
    keyPoints: [
      '**생성자 주입(Constructor Injection)**을 사용하면 의존 필드를 `final`로 불변 선언할 수 있고, 순수 Java 단위 테스트에서 스프링 컨테이너 없이 목 객체를 바로 주입할 수 있으며, 순환 참조 발생 시 런타임이 아닌 애플리케이션 기동 시점에 조기 감지합니다.',
      'Spring 빈의 기본 스코프는 **Singleton**(컨테이너당 인스턴스 1개)이므로 빈 내부에 요청별 가변 상태 필드를 두면 절대 안 됩니다(Stateless 설계). 매번 새 객체가 필요한 Prototype 빈을 Singleton 안에 주입할 때는 `ObjectProvider`나 Scoped Proxy를 사용해야 매 호출 새 인스턴스를 얻습니다.',
      'Spring AOP(`@Transactional`, `@Async`, `@Cacheable`)는 대상 빈을 감싼 **프록시(Spring Boot 2+ 기본 CGLIB 상속 프록시)**가 외부 호출을 가로채어 부가 기능을 실행합니다. 같은 클래스 내부에서 `this.method()`로 호출하면(**Self-Invocation**) 프록시를 거치지 않으므로 어드바이스가 전혀 동작하지 않습니다.',
      '`@Transactional`의 기본 전파 속성은 `REQUIRED`(기존 트랜잭션이 있으면 참여, 없으면 새로 시작)입니다. 반면 `REQUIRES_NEW`는 기존 트랜잭션을 잠시 보류하고 **항상 별도의 새 물리 트랜잭션**(새 DB 커넥션)을 시작합니다.',
      '`@Transactional`의 기본 롤백 규칙은 Unchecked(`RuntimeException`)와 `Error`만 **자동 롤백**하며, Checked Exception(`IOException`, `SQLException`)은 기본적으로 **커밋**됩니다(롤백하려면 `rollbackFor = Exception.class` 명시 필요).',
    ],
    formulas: [],
    assumptions: [
      'CGLIB 프록시는 대상 클래스를 런타임에 상속(`extends`)하여 메서드를 오버라이드하므로, `final` 클래스, `final` 메서드, 그리고 `private` 메서드에는 `@Transactional` 프록시 어드바이스를 적용할 수 없습니다.',
      '`@Transactional(readOnly = true)`는 JPA/Hibernate에서 스냅샷 유지·더티 체킹(Dirty Checking) 생략으로 메모리를 절약하고, DB 리플리케이션 환경에서 읽기 전용(Replica) 데이터소스 라우팅 힌트로 활용됩니다.',
      '표준 SQL 4대 격리 수준(`READ_UNCOMMITTED`, `READ_COMMITTED`, `REPEATABLE_READ`, `SERIALIZABLE`) 중 MySQL InnoDB 기본값은 `REPEATABLE_READ`, PostgreSQL·Oracle 기본값은 `READ_COMMITTED`입니다.',
    ],
    examTraps: [
      {
        id: 'trap-jspr-self-invocation',
        title: '같은 클래스 내부 호출(Self-Invocation)로 @Transactional이 무시되는 함정',
        trap: '트랜잭션이 없는 `placeOrder()` 메서드 안에서 같은 클래스의 `@Transactional(propagation = REQUIRES_NEW) void saveAuditLog()`를 `this.saveAuditLog()`로 호출하면 새 트랜잭션이 열린다고 생각합니다.',
        correction:
          '내부 호출 `this.saveAuditLog()`는 Spring AOP 프록시를 거치지 않고 실제 타깃 인스턴스 메서드를 직접 실행하므로 `@Transactional`이 완전히 무시됩니다. 별도 스프링 빈(`AuditService`)으로 분리해 주입받거나 자기 프록시 참조로 외부 경계를 타야 프록시가 동작합니다.',
      },
      {
        id: 'trap-jspr-checked-no-rollback',
        title: '@Transactional에서 Checked Exception 발생 시 자동 롤백 착각 함정',
        trap: '`@Transactional` 메서드에서 `IOException`이나 커스텀 Checked Exception이 던져지면 DB 변경 사항이 자동으로 롤백된다고 믿습니다.',
        correction:
          'Spring `@Transactional` 기본 정책은 `RuntimeException`과 `Error`만 롤백하고 Checked Exception은 비즈니스 결과의 일부로 보아 **커밋**해 버립니다. Checked 예외까지 롤백하려면 반드시 `@Transactional(rollbackFor = Exception.class)`를 지정해야 합니다.',
      },
      {
        id: 'trap-jspr-singleton-state',
        title: 'Singleton 빈에 가변 인스턴스 필드를 선언해 동시 요청이 오염되는 함정',
        trap: '`@Service` 클래스 필드에 `private Order currentOrder;`를 두고 요청마다 갱신해 여러 메서드에서 편하게 꺼내 씁니다.',
        correction:
          'Spring `@Service`는 기본 **Singleton** 스코프이므로 모든 HTTP 요청 스레드가 같은 인스턴스 필드를 공유합니다. 동시 요청 시 스레드 A의 주문이 스레드 B에 의해 덮어써지는 치명적 데이터 혼선이 발생하므로 반드시 지역 변수/매개변수로만 상태를 전달해야 합니다.',
      },
      {
        id: 'trap-jspr-requires-new-pool',
        title: 'REQUIRED 전파의 rollback-only 전염 및 REQUIRES_NEW 커넥션 고갈 함정',
        trap: '`REQUIRED`로 합류한 내부 트랜잭션 예외를 외부에서 `try-catch`로 잡으면 외부 트랜잭션은 무조건 정상 커밋된다고 생각하거나, 곳곳에 `REQUIRES_NEW`를 남발합니다.',
        correction:
          '`REQUIRED`에서 내부 빈이 예외를 던져 `rollback-only` 마킹이 찍히면 외부에서 `catch`로 삼켜도 커밋 시점에 `UnexpectedRollbackException`이 발생합니다. 반대로 `REQUIRES_NEW`를 중첩 남발하면 하나의 요청이 DB 커넥션 2개 이상을 동시에 점유해 HikariCP 커넥션 풀 고갈 데드락이 일어날 수 있습니다.',
      },
    ],
    nuanceComparisons: [
      {
        id: 'nuance-jspr-constructor-vs-field',
        leftLabel: '생성자 주입 (`private final`)',
        rightLabel: '필드 주입 (`@Autowired` 필드)',
        difference:
          '생성자 주입은 불변성(`final`), 순환 참조 조기 차단, 순수 Java 테스트 용이성을 모두 제공합니다. 필드 주입은 리플렉션에 의존해 컨테이너 없이 주입이 번거롭고 `final` 선언이 불가능하며 순환 참조·과도한 의존성 비대화를 숨깁니다.',
        whenToUse:
          '필수 의존성은 항상 생성자 주입(Lombok `@RequiredArgsConstructor` 활용)을 사용합니다.',
      },
      {
        id: 'nuance-jspr-required-vs-requires-new',
        leftLabel: '`Propagation.REQUIRED` (기본값)',
        rightLabel: '`Propagation.REQUIRES_NEW`',
        difference:
          '`REQUIRED`는 부모 물리 트랜잭션에 합류해 커넥션 1개를 공유하고 함께 커밋·롤백됩니다. `REQUIRES_NEW`는 부모 트랜잭션을 일시 중단(Suspend)하고 별도 DB 커넥션으로 독립 커밋·롤백합니다.',
        whenToUse:
          '일반 도메인 서비스 연계에는 `REQUIRED`를, 본 주문 트랜잭션이 롤백되더라도 실패 감사 로그/이력은 반드시 남겨야 할 때만 신중하게 `REQUIRES_NEW`를 사용합니다.',
      },
      {
        id: 'nuance-jspr-jdk-vs-cglib',
        leftLabel: 'JDK Dynamic Proxy',
        rightLabel: 'CGLIB Proxy (Spring Boot 기본)',
        difference:
          'JDK 동적 프록시는 반드시 **인터페이스**가 있어야 생성되며 구현 클래스 타입으로 주입받을 수 없습니다. CGLIB는 대상 클래스를 바이트코드로 **상속(Subclassing)**하므로 인터페이스 없이도 동작하지만 `final` 클래스·메서드는 프록시화할 수 없습니다.',
        whenToUse:
          'Spring Boot 기본 설정(`proxyTargetClass=true`)인 CGLIB를 따르되 `@Transactional` 적용 클래스/메서드에 `final`/`private`을 붙이지 않도록 주의합니다.',
      },
    ],
  },
  java: {
    snippets: [
      {
        id: 'java-spring-self-invocation-fix',
        title: 'AOP 프록시 Self-Invocation 버그 vs 외부 빈(AuditService) 분리 해결',
        library: 'spring-core',
        description:
          'Spring @Transactional AOP 프록시가 외부 호출에서는 동작하고 내부 this 호출에서는 건너뛰는 메커니즘을 순수 Java 프록시 모델로 확인합니다.',
        code: `// Spring AOP 구조 개념 예제:
// [잘못된 예: Self-Invocation]
// class OrderService {
//     public void placeOrder(String id) {
//         this.saveAuditLog(id); // 프록시 미경유 -> @Transactional(REQUIRES_NEW) 무시됨!
//     }
//     @Transactional(propagation = Propagation.REQUIRES_NEW)
//     public void saveAuditLog(String id) { ... }
// }

// [올바른 예: 별도 빈 분리 + 생성자 주입]
interface AuditService {
    void saveAuditLog(String orderId);
}

class OrderService {
    private final AuditService auditService; // 외부 빈의 프록시 객체가 주입됨

    OrderService(AuditService auditService) {
        this.auditService = auditService;
    }

    public void placeOrder(String orderId) {
        // 외부 프록시 경계를 통과하므로 TransactionInterceptor(REQUIRES_NEW) 정상 실행
        auditService.saveAuditLog(orderId);
    }
}`,
        notes: [
          'CGLIB 프록시에서는 private/final/static 메서드 역시 오버라이드할 수 없으므로 @Transactional을 붙여도 트랜잭션이 적용되지 않습니다.',
          '만약 Checked Exception 발생 시 롤백이 필요하다면 @Transactional(rollbackFor = Exception.class)를 명시하세요.',
        ],
      },
      {
        id: 'java-spring-rollback-isolation-reference',
        title: '@Transactional 전파·롤백·readOnly 설정 표준 패턴',
        library: 'spring-core',
        description:
          'Checked Exception 롤백 설정, 읽기 전용 최적화, Singleton 무상태 설계 원칙을 담은 Spring 서비스 템플릿입니다.',
        code: `// Spring 서비스 표준 설계 패턴 (선언적 트랜잭션)
// @Service
// @Transactional(readOnly = true) // 클래스 기본값: 조회 전용(더티 체킹 생략, Replica 라우팅)
public class PaymentAppServiceTemplate {
    // 반드시 생성자 주입(final)으로 불변 및 Stateless 유지
    // private final PaymentRepository paymentRepository;
    // private final AuditService auditService;

    // 쓰기 메서드에만 readOnly = false 및 Checked 예외 롤백 전략 명시
    // @Transactional(rollbackFor = Exception.class)
    public void capturePayment(String paymentId) throws Exception {
        if (paymentId == null || paymentId.isBlank()) {
            throw new IllegalArgumentException("Unchecked는 기본 롤백");
        }
        // 외부 I/O 후 Checked Exception이 발생해도 rollbackFor 지정으로 롤백 보장
    }
}`,
        notes: [
          '클래스 상단에 @Transactional(readOnly = true)를 두고 쓰기 메서드에만 @Transactional을 오버라이드하는 방식이 실무 표준입니다.',
          '단, readOnly = true 트랜잭션 안에서 실수로 INSERT/UPDATE 쓰기를 호출하면 DB/드라이버에 따라 예외가 발생할 수 있습니다.',
        ],
      },
    ],
    resultTables: [
      {
        id: 'java-spring-tx-propagation-rollback-table',
        title: '@Transactional 전파 속성 & 예외별 롤백 동작 요약표',
        sourceLibrary: 'spring-core',
        description: '트랜잭션 전파 옵션 및 발생 예외 타입에 따른 물리 트랜잭션·커밋/롤백 결과입니다.',
        columns: ['설정 / 상황', '물리 트랜잭션 동작', '기본 결과', '실무 주의사항'],
        rows: [
          ['REQUIRED (기본값)', '기존 트랜잭션 합류 (없으면 신규)', '내부 예외 시 전체 rollback-only', '외부 catch로 삼켜도 UnexpectedRollbackException 가능'],
          ['REQUIRES_NEW', '기존 보류 후 새 커넥션·트랜잭션 시작', '부모와 독립적으로 커밋/롤백', '커넥션 2개 동시 점유 -> 커넥션 풀 고갈 주의'],
          ['RuntimeException / Error', 'Spring 기본 롤백 대상', '자동 롤백 (Rollback)', '별도 noRollbackFor 지정 없을 시 항상 롤백'],
          ['Checked Exception (IOException)', 'Spring 기본 커밋 대상', '자동 커밋 (Commit!)', '롤백하려면 rollbackFor = Exception.class 필수'],
          ['Self-Invocation (this.txMethod())', 'AOP 프록시 미경유', '트랜잭션 미적용', '별도 빈으로 분리해 생성자 주입 후 호출'],
        ],
        interpretationPoints: [
          '`@Transactional`이 붙은 메서드에서 Checked Exception이 발생했는데 `rollbackFor`를 빼먹으면 **데이터가 그대로 커밋**되는 치명적인 버그가 발생합니다.',
          '내부 메서드 호출(`this.method()`)은 프록시 객체를 거치지 않으므로 어노테이션 속성이 전혀 반영되지 않습니다.',
        ],
      },
      {
        id: 'java-isolation-anomalies-table',
        title: 'DB 트랜잭션 4대 격리 수준(Isolation Level)과 이상 현상 비교표',
        sourceLibrary: 'spring-core',
        description: '격리 수준에 따라 허용되거나 차단되는 동시성 이상 현상(Read Anomaly) 정리표입니다.',
        columns: ['격리 수준', 'Dirty Read', 'Non-Repeatable Read', 'Phantom Read', '특징 / 기본 DB'],
        rows: [
          ['READ_UNCOMMITTED', '발생 가능', '발생 가능', '발생 가능', '커밋 안 된 데이터 조회 (거의 미사용)'],
          ['READ_COMMITTED', '차단', '발생 가능', '발생 가능', 'PostgreSQL, Oracle 기본값'],
          ['REPEATABLE_READ', '차단', '차단', '엔진별 상이(InnoDB MVCC/Gap Lock 차단)', 'MySQL InnoDB 기본값'],
          ['SERIALIZABLE', '차단', '차단', '차단', '가장 엄격하지만 동시성 처리량 급감'],
        ],
        interpretationPoints: [
          '`Dirty Read`는 다른 트랜잭션이 아직 커밋하지 않고 나중에 롤백할 데이터를 읽어버리는 현상입니다.',
          '`Non-Repeatable Read`는 같은 행(Row)을 한 트랜잭션 안에서 두 번 읽었을 때 값이 달라지는 현상이고, `Phantom Read`는 같은 `WHERE` 조건 범위 조회 결과의 행 개수가 달라지는 현상입니다.',
        ],
      },
    ],
  },
  practiceMissions: [
    {
      id: 'mission-java-spring-proxy-self-invocation',
      title: 'AOP 프록시 Self-Invocation 버그를 외부 빈 분리로 해결하기',
      difficulty: 'intermediate',
      description:
        '아래 코드는 Spring AOP 트랜잭션 프록시 동작을 순수 Java로 모델링한 시뮬레이션입니다. 현재 `OrderService`가 `this.saveAuditLog()`를 직접 내부 호출(Self-Invocation)해 `AuditTxProxy`의 `BEGIN_TX:REQUIRES_NEW`가 실행되지 않고 있습니다. `AuditService` 인터페이스를 별도로 분리·주입해 외부 프록시를 경유하도록 리팩토링하세요.',
      starterCode: `import java.util.ArrayList;
import java.util.List;

public class Main {
    interface AuditService {
        void recordAudit(String orderId);
    }

    static class AuditServiceImpl implements AuditService {
        private final List<String> txLog;

        AuditServiceImpl(List<String> txLog) {
            this.txLog = txLog;
        }

        @Override
        public void recordAudit(String orderId) {
            txLog.add("AUDIT_COMMIT:" + orderId);
        }
    }

    // Spring AOP 프록시 시뮬레이터: 외부에서 recordAudit 호출 시 REQUIRES_NEW 트랜잭션 시작/종료
    static class AuditTxProxy implements AuditService {
        private final AuditService target;
        private final List<String> txLog;

        AuditTxProxy(AuditService target, List<String> txLog) {
            this.target = target;
            this.txLog = txLog;
        }

        @Override
        public void recordAudit(String orderId) {
            txLog.add("BEGIN_TX:REQUIRES_NEW");
            target.recordAudit(orderId);
            txLog.add("END_TX:REQUIRES_NEW");
        }
    }

    // TODO: Self-Invocation(this.saveAuditLogInternal) 대신
    // 생성자 주입받은 AuditService(프록시)의 recordAudit(orderId)를 호출하도록 수정하세요.
    static class OrderService {
        private final List<String> txLog;

        OrderService(List<String> txLog) {
            this.txLog = txLog;
        }

        public void placeOrder(String orderId) {
            // 안티패턴: 자기 내부 메서드 직접 호출 -> 프록시 미경유로 BEGIN_TX 누락!
            this.saveAuditLogInternal(orderId);
        }

        private void saveAuditLogInternal(String orderId) {
            txLog.add("AUDIT_COMMIT:" + orderId);
        }
    }

    public static void main(String[] args) {
        List<String> txLog = new ArrayList<>();
        AuditService auditProxy = new AuditTxProxy(new AuditServiceImpl(txLog), txLog);

        // TODO: OrderService 생성자에 auditProxy를 주입해 placeOrder("ORD-77") 실행 시
        // [BEGIN_TX:REQUIRES_NEW, AUDIT_COMMIT:ORD-77, END_TX:REQUIRES_NEW]가 출력되도록 수정하세요.
        OrderService orderService = new OrderService(txLog);
        orderService.placeOrder("ORD-77");
        System.out.println("txLog=" + txLog);
    }
}`,
      testCases: [
        {
          id: 'tc-u10-proxy-invocation',
          name: '별도 빈(AuditService) 생성자 주입 후 프록시 경유 호출',
          input: 'orderService = new OrderService(auditProxy); orderService.placeOrder("ORD-77")',
          expectedOutput: 'txLog=[BEGIN_TX:REQUIRES_NEW, AUDIT_COMMIT:ORD-77, END_TX:REQUIRES_NEW]',
          scenario: 'Self-Invocation을 제거해 AuditTxProxy가 트랜잭션을 정상 시작/종료해야 합니다.',
        },
      ],
      validationRules: [
        {
          id: 'rule-u10-audit-field',
          label: 'OrderService에 AuditService 필드 및 생성자 주입 구현',
          pattern: 'private\\s+final\\s+AuditService\\s+\\w+[\\s\\S]*?OrderService\\s*\\(\\s*AuditService',
          feedback: '`OrderService`에 `private final AuditService auditService;` 필드를 추가하고 생성자로 주입받으세요.',
        },
        {
          id: 'rule-u10-delegate-proxy',
          label: 'placeOrder 내부에서 외부 빈 auditService.recordAudit() 호출',
          pattern: 'placeOrder[\\s\\S]*?auditService\\.recordAudit\\s*\\(\\s*orderId\\s*\\)',
          feedback: '`this.saveAuditLogInternal(orderId)` 대신 주입받은 `auditService.recordAudit(orderId)`를 호출하세요.',
        },
        {
          id: 'rule-u10-inject-proxy',
          label: 'main에서 auditProxy를 OrderService에 주입',
          pattern: 'new\\s+OrderService\\s*\\(\\s*auditProxy\\s*\\)',
          feedback: '`main` 메서드에서 `new OrderService(auditProxy)`로 프록시 빈을 주입하세요.',
        },
      ],
      solutionCode: `import java.util.ArrayList;
import java.util.List;

public class Main {
    interface AuditService {
        void recordAudit(String orderId);
    }

    static class AuditServiceImpl implements AuditService {
        private final List<String> txLog;

        AuditServiceImpl(List<String> txLog) {
            this.txLog = txLog;
        }

        @Override
        public void recordAudit(String orderId) {
            txLog.add("AUDIT_COMMIT:" + orderId);
        }
    }

    static class AuditTxProxy implements AuditService {
        private final AuditService target;
        private final List<String> txLog;

        AuditTxProxy(AuditService target, List<String> txLog) {
            this.target = target;
            this.txLog = txLog;
        }

        @Override
        public void recordAudit(String orderId) {
            txLog.add("BEGIN_TX:REQUIRES_NEW");
            target.recordAudit(orderId);
            txLog.add("END_TX:REQUIRES_NEW");
        }
    }

    static class OrderService {
        private final AuditService auditService;

        OrderService(AuditService auditService) {
            this.auditService = auditService;
        }

        public void placeOrder(String orderId) {
            auditService.recordAudit(orderId);
        }
    }

    public static void main(String[] args) {
        List<String> txLog = new ArrayList<>();
        AuditService auditProxy = new AuditTxProxy(new AuditServiceImpl(txLog), txLog);
        OrderService orderService = new OrderService(auditProxy);

        orderService.placeOrder("ORD-77");
        System.out.println("txLog=" + txLog);
    }
}`,
      solutionExplanation:
        '기존 코드는 `OrderService` 내부에서 `this.saveAuditLogInternal()`을 직접 호출했기 때문에 프록시(`AuditTxProxy`)를 전혀 거치지 못했습니다. 감사 로깅 책임을 별도 인터페이스/빈(`AuditService`)으로 분리해 생성자로 주입받으면 `auditService.recordAudit()` 호출이 프록시 객체를 통과하므로 `@Transactional(REQUIRES_NEW)` 어드바이스가 정상 작동합니다.',
    },
  ],
};
