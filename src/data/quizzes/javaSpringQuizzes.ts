import type { QuizQuestion } from '@/types/content';

export const javaSpringQuizzes: QuizQuestion[] = [
  {
    id: 'q-jspr-01',
    topicId: 'java-spring-core-tx',
    subject: 'java',
    type: 'theory',
    difficulty: 'basic',
    question:
      'Spring DI에서 필드 주입(`@Autowired` 필드)보다 **생성자 주입(Constructor Injection)**이 표준으로 권장되는 이유로 옳은 것은?',
    options: [
      '생성자 주입을 사용하면 의존 빈을 매번 `new`로 직접 생성하므로 Spring 컨테이너가 필요 없어진다.',
      '의존 필드를 `final`로 불변 선언할 수 있고, 순수 단위 테스트에서 목(Mock) 주입이 쉬우며, 순환 참조 발생 시 애플리케이션 기동 시점에 조기 감지할 수 있다.',
      '생성자 주입은 리플렉션 없이 실행 시점에 의존 빈을 `null` 상태로 지연 주입할 수 있다.',
      '생성자가 여러 개여도 `@Autowired`를 절대 붙이지 않아도 Spring이 알아서 가장 긴 생성자를 선택한다.',
      '생성자 주입을 사용하면 해당 빈의 기본 스코프가 자동으로 `Prototype`으로 바뀐다.',
    ],
    correctIndex: 1,
    explanation:
      '생성자 주입은 필수 의존성 누락을 컴파일 타임에 막고 `final` 불변성을 보장하며, 두 빈이 서로 생성자로 의존할 때 애플리케이션 기동 단계에서 `BeanCurrentlyInCreationException`으로 순환 참조를 즉시 발견할 수 있습니다.',
    optionExplanations: [
      '오답: 운영 환경에서는 여전히 Spring IoC 컨테이너가 빈을 생성·연결해 주며, 단위 테스트에서 컨테이너 없이도 쉽게 생성할 수 있다는 점이 장점입니다.',
      '정답: 불변성(`final`), 순수 테스트 용이성, 순환 참조 기동 시 조기 감지가 생성자 주입의 3대 핵심 장점입니다.',
      '오답: 생성자 주입은 생성 시점에 모든 필수 의존 빈이 준비되어야 하므로 누락된 상태의 반쪽 객체 생성을 막아 줍니다.',
      '오답: 생성자가 단 1개일 때만 `@Autowired`를 생략할 수 있으며, 2개 이상이면 주입 대상 생성자에 명시해야 합니다.',
      '오답: 주입 방식과 무관하게 Spring 빈의 기본 스코프는 항상 `Singleton`입니다.',
    ],
  },
  {
    id: 'q-jspr-02',
    topicId: 'java-spring-core-tx',
    subject: 'java',
    type: 'theory',
    difficulty: 'intermediate',
    question:
      'Spring Bean 스코프(`Singleton` vs `Prototype`) 설계 시 발생할 수 있는 장애 패턴으로 옳은 것은?',
    options: [
      '기본 `Singleton` 스코프의 `@Service` 클래스 필드에 `private User loginUser;`를 두고 요청마다 갱신해 사용하면 멀티스레드 요청 간 데이터 오염이 발생한다.',
      '`Prototype` 스코프 빈을 `Singleton` 빈의 생성자로 한 번 주입받으면 메서드를 호출할 때마다 매번 새 `Prototype` 인스턴스가 자동으로 생성된다.',
      '`Prototype` 스코프 빈은 컨테이너 종료 시 `@PreDestroy` 콜백이 항상 자동으로 호출된다.',
      '요청마다 독립 데이터를 유지하려면 `@Service` 빈의 필드 앞에 `volatile`만 붙이면 충분하다.',
      'Spring 빈은 요청마다 매번 새로 생성되는 `Request` 스코프가 기본값이다.',
    ],
    correctIndex: 0,
    explanation:
      'Spring 빈의 기본 스코프는 `Singleton`(컨테이너당 1개)이므로 인스턴스 필드에 요청 상태를 저장하면 동시 요청 스레드끼리 값을 덮어씁니다. 또한 `Singleton`에 `Prototype`을 단순 주입하면 생성 시 1회만 주입되므로 매번 새 빈이 필요하면 `ObjectProvider<T>`나 Scoped Proxy를 써야 합니다.',
    optionExplanations: [
      '정답: Singleton 빈은 모든 요청 스레드가 공유하므로 반드시 무상태(Stateless)로 설계하고 요청 상태는 지역 변수/매개변수로 다뤄야 합니다.',
      '오답: `Singleton` 생성 시점에 `Prototype` 빈이 1번만 주입되어 계속 같은 인스턴스를 쓰게 되므로 `ObjectProvider.getObject()` 등이 필요합니다.',
      '오답: `Prototype` 빈은 생성과 의존성 주입·초기화까지만 컨테이너가 관여하고 소멸(`@PreDestroy`)은 관리하지 않습니다.',
      '오답: `volatile`을 붙여도 스레드 A가 쓴 값을 스레드 B가 덮어쓰는 근본적인 공유 상태 오염을 막을 수 없습니다.',
      '오답: 기본 빈 스코프는 `Singleton`입니다.',
    ],
  },
  {
    id: 'q-jspr-03',
    topicId: 'java-spring-core-tx',
    subject: 'java',
    type: 'theory',
    difficulty: 'intermediate',
    question:
      'Spring AOP 프록시(JDK Dynamic Proxy vs CGLIB)와 **Self-Invocation(자기 내부 호출)** 한계에 대한 설명으로 옳은 것은?',
    options: [
      '같은 빈 내부에서 `@Transactional` 없는 `outer()`가 `@Transactional(propagation = REQUIRES_NEW)`가 붙은 `this.inner()`를 호출하면 프록시가 가로채 새 트랜잭션을 시작한다.',
      'Spring AOP는 외부 호출이 프록시 객체를 통과할 때만 어드바이스를 적용하므로 `this.inner()` 내부 호출은 프록시를 우회해 `@Transactional`이 무시되며, 별도 빈 분리 등으로 외부 경계를 타야 해결된다.',
      'CGLIB 프록시는 대상 클래스를 상속해 생성하므로 `final` 메서드나 `private` 메서드에도 `@Transactional`이 완벽히 적용된다.',
      'JDK Dynamic Proxy는 인터페이스가 전혀 없는 일반 클래스에도 적용할 수 있다.',
      'Spring Boot 2.x/3.x의 기본 AOP 프록시 방식은 항상 JDK Dynamic Proxy(`proxyTargetClass = false`)이다.',
    ],
    correctIndex: 1,
    explanation:
      '프록시 기반 AOP는 클라이언트 -> 프록시 -> 타깃 순서로 호출될 때만 부가 기능을 실행합니다. 타깃 내부에서 `this.method()`를 호출하면 프록시를 거치지 않으므로 `@Transactional`, `@Async`, `@Cacheable` 등이 모두 동작하지 않습니다. 또한 CGLIB 상속 프록시는 `final`/`private` 메서드를 오버라이드할 수 없습니다.',
    optionExplanations: [
      '오답: `this.inner()` 호출은 프록시를 거치지 않으므로 `@Transactional` 어노테이션이 완전히 무시됩니다.',
      '정답: 프록시 우회로 인한 Self-Invocation 한계와 별도 협력 빈 분리 해결책을 정확히 설명합니다.',
      '오답: CGLIB은 서브클래싱(상속) 기반이므로 `final` 클래스·`final` 메서드·`private` 메서드에 프록시 어드바이스를 입힐 수 없습니다.',
      '오답: 인터페이스가 필수인 것은 JDK Dynamic Proxy이며, 클래스 직접 프록시화는 CGLIB의 특징입니다.',
      '오답: Spring Boot 2.0 이후 기본값은 `spring.aop.proxy-target-class=true`로 CGLIB을 기본 사용합니다.',
    ],
  },
  {
    id: 'q-jspr-04',
    topicId: 'java-spring-core-tx',
    subject: 'java',
    type: 'theory',
    difficulty: 'intermediate',
    question:
      '`@Transactional`의 전파 속성 `REQUIRED`와 `REQUIRES_NEW`의 차이 및 주의사항으로 옳은 것은?',
    options: [
      '`REQUIRED`로 부모 트랜잭션에 합류한 자식 메서드에서 `RuntimeException`이 발생해 `rollback-only` 마킹이 되어도, 부모가 `try-catch`로 예외를 잡으면 부모는 정상 커밋된다.',
      '`REQUIRED`는 기존 트랜잭션에 합류(없으면 생성)해 커넥션 1개를 공유하고, `REQUIRES_NEW`는 부모 트랜잭션을 보류한 채 새 물리 트랜잭션(새 DB 커넥션)을 열므로 남발 시 커넥션 풀 고갈 위험이 있다.',
      '`REQUIRES_NEW`는 부모 트랜잭션이 롤백되면 자식 트랜잭션까지 반드시 함께 롤백한다.',
      '`REQUIRES_NEW`는 항상 기존 부모 DB 커넥션 1개만 재사용하므로 HikariCP 커넥션 풀 고갈과 무관하다.',
      '`@Transactional`의 기본 전파 속성은 `REQUIRES_NEW`이다.',
    ],
    correctIndex: 1,
    explanation:
      '`REQUIRED`가 기본값이며 예외로 내부 논리 트랜잭션이 `rollback-only` 마킹되면 외부에서 `catch`로 삼켜도 최종 커밋 시 `UnexpectedRollbackException`이 발생합니다. `REQUIRES_NEW`는 독립 물리 트랜잭션이라 독립 커밋되지만 하나의 요청이 커넥션 2개를 동시에 점유하므로 풀 고갈에 주의해야 합니다.',
    optionExplanations: [
      '오답: 논리 트랜잭션 하나라도 예외로 `rollback-only`가 설정되면 전체 물리 트랜잭션이 롤백되며 외부 커밋 시도 시 `UnexpectedRollbackException`이 발생합니다.',
      '정답: `REQUIRED`(합류·커넥션 공유) vs `REQUIRES_NEW`(독립 새 커넥션·풀 고갈 주의) 핵심 차이를 정확히 짚었습니다.',
      '오답: `REQUIRES_NEW`는 독립된 물리 트랜잭션이므로 자식이 먼저 커밋되었다면 이후 부모가 롤백되어도 자식 결과는 롤백되지 않고 남습니다.',
      '오답: 부모 커넥션을 보류(Hold)한 채 자식이 2번째 커넥션을 빌려 오므로 커넥션 점유가 배로 늘어납니다.',
      '오답: `@Transactional` 기본 전파 속성은 `Propagation.REQUIRED`입니다.',
    ],
  },
  {
    id: 'q-jspr-05',
    topicId: 'java-spring-core-tx',
    subject: 'java',
    type: 'theory',
    difficulty: 'basic',
    question:
      'Spring `@Transactional`의 예외별 롤백(Rollback) 기본 정책과 `readOnly = true` 옵션에 대한 설명으로 옳은 것은?',
    options: [
      '`@Transactional` 메서드 내부에서 `IOException`(Checked Exception)이 발생하면 기본 설정으로도 DB 변경이 자동 롤백된다.',
      '기본 설정에서는 `RuntimeException`과 `Error`만 자동 롤백되고 Checked Exception은 커밋되므로, Checked 예외도 롤백하려면 `rollbackFor = Exception.class`를 명시해야 한다.',
      '`@Transactional(readOnly = true)`를 붙이면 JPA 더티 체킹 비용이 오히려 두 배로 증가한다.',
      '`noRollbackFor` 옵션을 지정하더라도 `IllegalArgumentException`은 절대 커밋될 수 없다.',
      '메서드 가시성이 `private`이어도 `@Transactional`만 붙이면 롤백 정책이 정상 작동한다.',
    ],
    correctIndex: 1,
    explanation:
      'Spring의 선언적 트랜잭션은 EJB 관례를 계승하여 `RuntimeException` 및 `Error` 발생 시에만 기본 롤백하고 Checked Exception은 커밋합니다. 따라서 파일/네트워크 `IOException` 등 Checked 예외에서도 DB를 되돌리려면 `rollbackFor`를 명시해야 합니다.',
    optionExplanations: [
      '오답: 기본 설정에서 Checked Exception(`IOException`, `SQLException` 등)이 던져지면 트랜잭션이 **커밋**됩니다.',
      '정답: Unchecked/Error 자동 롤백, Checked 기본 커밋 및 `rollbackFor = Exception.class` 지정 규약을 정확히 설명합니다.',
      '오답: `readOnly = true`는 스냅샷 유지 및 더티 체킹(Dirty Checking)을 생략하여 오히려 메모리·성능을 최적화합니다.',
      '오답: `noRollbackFor = IllegalArgumentException.class`를 지정하면 해당 Unchecked 예외가 나도 롤백하지 않고 커밋할 수 있습니다.',
      '오답: AOP 프록시가 `private` 메서드를 감쌀 수 없으므로 `private` 메서드 위 `@Transactional`은 무시됩니다.',
    ],
  },
  {
    id: 'q-jspr-06',
    topicId: 'java-spring-core-tx',
    subject: 'java',
    type: 'theory',
    difficulty: 'intermediate',
    question:
      '데이터베이스 트랜잭션 격리 수준(Isolation Level)과 동시성 이상 현상(Read Anomaly)의 연결로 옳은 것은?',
    options: [
      '`READ_COMMITTED`는 커밋되지 않은 데이터를 읽는 `Dirty Read`까지 허용한다.',
      '`Dirty Read`는 다른 트랜잭션이 아직 커밋하지 않고 나중에 롤백할 변경 값을 읽어버리는 현상이며, `READ_COMMITTED` 이상부터 차단된다.',
      '`REPEATABLE_READ`에서도 같은 행을 두 번 읽었을 때 값이 바뀌는 `Non-Repeatable Read`가 항상 발생한다.',
      'PostgreSQL과 Oracle의 기본 격리 수준은 `SERIALIZABLE`이다.',
      '`Phantom Read`는 같은 행의 컬럼 값이 수정되는 현상만 가리키며 새 행 삽입으로 개수가 바뀌는 것은 포함하지 않는다.',
    ],
    correctIndex: 1,
    explanation:
      '`READ_COMMITTED`부터 `Dirty Read`가 차단되고, `REPEATABLE_READ`부터 `Non-Repeatable Read`(동일 행 재조회 시 값 변동)가 차단됩니다. `Phantom Read`는 동일 조건 범위 조회 중 다른 트랜잭션의 INSERT/DELETE로 결과 행 집합 자체가 달라지는 현상입니다.',
    optionExplanations: [
      '오답: `Dirty Read`가 허용되는 가장 낮은 수준은 `READ_UNCOMMITTED`이며, `READ_COMMITTED`부터는 커밋된 데이터만 읽습니다.',
      '정답: `Dirty Read`의 정확한 정의와 `READ_COMMITTED` 이상에서의 차단 여부를 바르게 설명했습니다.',
      '오답: `REPEATABLE_READ`는 이름 그대로 한 트랜잭션 내에서 동일 행을 반복 조회해도 같은 값을 보장하여 `Non-Repeatable Read`를 막습니다.',
      '오답: PostgreSQL과 Oracle 기본값은 `READ_COMMITTED`이며, MySQL InnoDB 기본값은 `REPEATABLE_READ`입니다.',
      '오답: 새 행의 추가/삭제로 범위 쿼리 결과 행 집합이 달라지는 현상이 바로 `Phantom Read`입니다.',
    ],
  },
  {
    id: 'q-jspr-07',
    topicId: 'java-spring-core-tx',
    subject: 'java',
    type: 'output-interpretation',
    difficulty: 'intermediate',
    question:
      '다음 Spring AOP 프록시 시뮬레이션 코드를 실행했을 때 `txLog` 출력 결과로 옳은 것은?',
    codeSnippet: `// 프록시 객체(OrderProxy)는 external()에 붙은 @Transactional만 가로채 "TX_START"/"TX_END"를 기록
class OrderBean {
    void outerNoTx(List<String> log) {
        log.add("OUTER");
        this.innerWithTx(log); // Self-Invocation: 프록시를 거치지 않고 this 직접 호출
    }
    // @Transactional(propagation = REQUIRES_NEW)
    void innerWithTx(List<String> log) {
        log.add("INNER");
    }
}

// 클라이언트 -> OrderProxy.outerNoTx() 호출 시: outerNoTx에는 어노테이션 없음
List<String> log = new ArrayList<>();
orderProxy.outerNoTx(log);
System.out.println(log);`,
    options: [
      '`[TX_START, OUTER, INNER, TX_END]`',
      '`[OUTER, TX_START, INNER, TX_END]`',
      '`[OUTER, INNER]` (Self-Invocation으로 `innerWithTx` 프록시 미경유)',
      '`[TX_START, OUTER, TX_START, INNER, TX_END, TX_END]`',
      '`IllegalStateException` 발생',
    ],
    correctIndex: 2,
    explanation:
      '`outerNoTx()` 자체에는 `@Transactional`이 없어 프록시가 트랜잭션을 열지 않고 실제 `OrderBean.outerNoTx()`로 위임합니다. 이어서 실제 타깃 객체 내부의 `this.innerWithTx(log)`가 호출되므로 프록시(`orderProxy`)를 거치지 못해 `TX_START`/`TX_END` 없이 `[OUTER, INNER]`만 기록됩니다.',
    optionExplanations: [
      '오답: `outerNoTx()`에는 `@Transactional`이 선언되어 있지 않으므로 `TX_START`가 실행되지 않습니다.',
      '오답: `this.innerWithTx(log)`는 프록시 객체가 아닌 자기 자신(`this`)을 직접 호출하므로 `TX_START`를 건너뜁니다.',
      '정답: Self-Invocation으로 인해 프록시 어드바이스가 무시되어 `[OUTER, INNER]`만 출력됩니다.',
      '오답: 두 메서드 모두 트랜잭션 프록시 개입 없이 일반 메서드로 실행됩니다.',
      '오답: 런타임 예외가 나지 않고 트랜잭션 없이 그대로 실행되는 조용한 버그로 이어집니다.',
    ],
  },
  {
    id: 'q-jspr-08',
    topicId: 'java-spring-core-tx',
    subject: 'java',
    type: 'output-interpretation',
    difficulty: 'basic',
    question:
      '다음 `@Transactional` 전파·롤백 동작 요약표를 보고 옳게 해석한 것을 고르세요.',
    resultTable: {
      id: 'q-jspr-tx-summary-table',
      title: '@Transactional 전파 및 예외별 동작 결과표',
      sourceLibrary: 'spring-core',
      columns: ['상황 / 옵션', '물리 트랜잭션', '기본 커밋/롤백 결과'],
      rows: [
        ['REQUIRED (기본값)', '부모 트랜잭션 합류 (커넥션 1개 공유)', '내부 예외 시 전체 rollback-only'],
        ['REQUIRES_NEW', '부모 보류 후 새 커넥션·트랜잭션 시작', '부모와 독립적으로 커밋/롤백'],
        ['RuntimeException 발생', 'Spring 기본 롤백 대상', '자동 롤백'],
        ['Checked Exception 발생', 'Spring 기본 커밋 대상', '자동 커밋 (rollbackFor 미지정 시)'],
      ],
      interpretationPoints: [
        'Checked Exception 롤백이 필요하면 rollbackFor = Exception.class를 명시해야 합니다.',
      ],
    },
    options: [
      '네 번째 행처럼 `@Transactional` 메서드에서 `IOException`이 발생했을 때 롤백하려면 `rollbackFor = Exception.class`를 지정해야 한다.',
      '두 번째 행의 `REQUIRES_NEW`를 10단계 중첩 호출하더라도 요청당 DB 커넥션은 항상 1개만 사용된다.',
      '첫 번째 행에서 내부 `REQUIRED` 메서드가 `RuntimeException`을 던지면 외부가 `try-catch`로 잡았을 때 항상 정상 커밋된다.',
      '세 번째 행의 `RuntimeException`은 `rollbackFor`를 직접 적지 않으면 롤백되지 않고 커밋된다.',
      '네 번째 행의 동작 때문에 비즈니스 입력 검증 실패 시에도 `IllegalArgumentException` 대신 항상 `IOException`을 던져야 안전하다.',
    ],
    correctIndex: 0,
    explanation:
      '표의 네 번째 행처럼 Spring `@Transactional`은 Checked Exception 발생 시 기본적으로 커밋하므로 롤백이 필요하다면 반드시 `rollbackFor` 속성을 지정해야 합니다.',
    optionExplanations: [
      '정답: Checked Exception은 기본 커밋 대상이므로 `rollbackFor = Exception.class` 명시가 필수입니다.',
      '오답: `REQUIRES_NEW`는 기존 커넥션을 보류한 채 매번 새 커넥션을 대여하므로 중첩 시 커넥션 풀 고갈 위험이 큽니다.',
      '오답: 내부에서 `rollback-only` 마킹이 찍히면 외부 `catch` 후 커밋 시점에 `UnexpectedRollbackException`이 발생해 전체 롤백됩니다.',
      '오답: 세 번째 행처럼 `RuntimeException`과 `Error`는 별도 설정 없이도 기본 자동 롤백 대상입니다.',
      '오답: 비즈니스 예외는 기본 롤백 대상인 `RuntimeException` 하위로 설계하는 것이 훨씬 안전하고 깔끔합니다.',
    ],
  },
];
