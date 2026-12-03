import type { Topic } from '@/types/content';

export const javaOopModern17Topic: Topic = {
  id: 'java-oop-modern17',
  order: 2,
  subject: 'java',
  category: 'java-oop',
  title: '객체지향 설계와 Java 17+ 모던 문법',
  titleEn: 'OOP Design, Composition, Record & Sealed Classes (Java 17+)',
  summary:
    '상속보다 합성(Composition)을 우선하는 객체지향 설계 원칙과 Java 16/17 핵심 문법인 record(Compact Constructor·방어적 복사) 및 sealed class/interface 계층 제어를 학습합니다.',
  tags: ['합성 vs 상속', 'record', 'sealed class', '불변성', 'equals/hashCode'],
  theory: {
    overview:
      '견고한 객체지향 설계는 변경의 파급 범위를 줄이는 데 초점이 맞춰져 있습니다. 구현 재사용을 위한 무분별한 상속(Inheritance) 대신 역할(Interface)에 의존해 부품처럼 조립하는 합성(Composition)을 우선하고, Java 17의 `record`와 `sealed class/interface`를 활용하면 불변 데이터 모델과 닫힌 도메인 계층을 간결하고 컴파일 타임 안전하게 표현할 수 있습니다.',
    keyPoints: [
      '합성(Composition, has-a)은 실행 시점에 전략 객체를 교체할 수 있고 상위 클래스 내부 구현 변화로부터 결합도를 낮춥니다.',
      'Java 16/17 `record`는 불변 데이터 운반체(Data Carrier)로, `final` 필드·생성자·접근자(`name()`, `getName()` 아님)·`equals`·`hashCode`·`toString`을 자동 생성합니다.',
      '`record`의 Compact Constructor(`OrderSummary { ... }`)는 매개변수를 재선언하지 않고 불변식 검증 및 방어적 복사(`items = List.copyOf(items)`)를 수행한 뒤 필드에 자동 할당합니다.',
      'Java 17 `sealed class` / `sealed interface`는 `permits` 절로 상속·구현 가능한 하위 타입을 명시적으로 제한하여 닫힌 도메인 대수적 데이터 타입(ADT)을 모델링합니다.',
      '`equals()`를 재정의할 때는 반드시 `hashCode()`도 함께 재정의해야 `HashMap`/`HashSet` 등 해시 기반 컬렉션의 규약(`a.equals(b) => a.hashCode() == b.hashCode()`)을 지킬 수 있습니다.',
    ],
    formulas: [],
    assumptions: [
      '`record`는 암묵적으로 `final` 클래스이며 `java.lang.Record`를 이미 상속하므로 다른 클래스를 `extends`할 수 없고, 헤더 외 추가 인스턴스 필드도 선언할 수 없습니다(인터페이스 `implements`와 `static` 필드는 허용).',
      '`sealed` 타입의 직접 하위 클래스/레코드는 반드시 `final`, `sealed`, `non-sealed` 세 가지 제어자 중 하나를 가져야 합니다(`record`는 암묵적 `final`이므로 별도 키워드 불필요).',
      'Java 17에서는 `switch` 타입 패턴 매칭이 프리뷰였으나 `instanceof` 패턴 매칭(`if (p instanceof CardPayment card)`)은 Java 16부터 정식 스펙입니다.',
    ],
    examTraps: [
      {
        id: 'trap-java-record-shallow',
        title: 'record의 얕은 불변성(Shallow Immutability) 함정',
        trap: '`record`는 완전한 불변 객체이므로 `record Order(List<String> items) {}`로 선언하면 리스트 내용도 절대 변경할 수 없다고 착각합니다.',
        correction:
          '`record`의 필드는 `final` 참조일 뿐, 필드가 `ArrayList`나 배열 같은 가변 객체라면 외부 참조를 통해 `.add()`로 내부 상태를 바꿀 수 있습니다. Compact Constructor에서 `items = List.copyOf(items);`로 방어적 복사를 해야 진짜 불변이 됩니다.',
      },
      {
        id: 'trap-java-record-extends',
        title: 'record의 상속 제약 및 접근자 메서드명 함정',
        trap: '`record`에 공통 부모 클래스를 `extends`시키거나, 기존 JavaBean처럼 `user.getName()` 메서드가 생성된다고 생각합니다.',
        correction:
          '`record`는 암묵적으로 `final`이고 `java.lang.Record`를 상속하므로 다른 클래스를 상속할 수 없습니다(인터페이스 구현만 가능). 또한 접근자 메서드는 `get` 접두사 없이 컴포넌트 이름 그대로 `user.name()` 형태로 생성됩니다.',
      },
      {
        id: 'trap-java-sealed-modifier',
        title: 'sealed 하위 타입의 제어자 누락 함정',
        trap: '`sealed class Shape permits Circle`을 선언하고 `class Circle extends Shape {}`처럼 일반 클래스로 정의해도 컴파일된다고 생각합니다.',
        correction:
          '`sealed` 타입의 `permits`에 포함된 하위 클래스는 계층 통제를 이어받기 위해 반드시 `final`(더 이상 상속 불가), `sealed`(다시 제한), `non-sealed`(봉인 해제) 중 하나를 명시해야 컴파일됩니다.',
      },
      {
        id: 'trap-java-equals-hashcode',
        title: 'equals()만 재정의하고 hashCode()를 누락한 해시 버그',
        trap: '논리적 동등성을 위해 `equals()`만 오버라이드하면 `HashSet`이나 `HashMap` 키 중복 제거도 정상 동작할 것이라 생각합니다.',
        correction:
          '`HashMap`/`HashSet`은 먼저 `hashCode()` 버킷을 비교한 뒤 `equals()`를 호출합니다. `hashCode()`가 다르면 `equals()`가 `true`여도 서로 다른 키로 취급되어 중복 삽입·조회 실패가 발생합니다.',
      },
    ],
    nuanceComparisons: [
      {
        id: 'nuance-java-composition-inheritance',
        leftLabel: '상속 (Inheritance · `extends`)',
        rightLabel: '합성 (Composition · 필드 주입)',
        difference:
          '상속은 컴파일 타임에 부모-자식 강결합(`is-a`)을 만들어 부모 내부 구현 변경 시 자식이 깨지는 취약한 기반 클래스 문제를 유발합니다. 합성은 인터페이스 필드(`has-a`)에 위임하여 캡슐화를 보존합니다.',
        whenToUse:
          '진정한 하위 타입 대체 관계(LSP 준수)와 제어된 계층에만 상속/`sealed`를 쓰고, 기능 확장·전략 교체에는 합성을 우선합니다.',
      },
      {
        id: 'nuance-java-class-record',
        leftLabel: '일반 `class` (가변/엔티티)',
        rightLabel: '`record` (불변 값 객체/DTO)',
        difference:
          '일반 클래스는 식별자(ID) 기반 수명 주기와 상태 변경 메서드, 상속이 가능합니다. `record`는 상태(모든 컴포넌트 값) 자체가 정체성이며 보일러플레이트 없는 투명한 불변 데이터 캐리어입니다.',
        whenToUse:
          'JPA `@Entity` 등 식별자·상태 전이가 필요한 도메인 엔티티에는 `class`를, API DTO·값 객체(VO)·다중 반환값에는 `record`를 사용합니다.',
      },
      {
        id: 'nuance-java-open-sealed',
        leftLabel: '일반 `interface` / `abstract class`',
        rightLabel: '`sealed interface` / `sealed class`',
        difference:
          '일반 인터페이스/추상 클래스는 패키지와 모듈 외부에서도 누구나 무제한 구현·상속할 수 있습니다. `sealed` 타입은 `permits` 목록에 선언된 유한한 타입만 구현할 수 있도록 컴파일러가 강제합니다.',
        whenToUse:
          '플러그인·서비스 SPI처럼 개방적 확장이 필요하면 일반 인터페이스를, 결제 수단·결과 상태(`Success | Failure`)처럼 경우의 수가 닫힌 도메인 모델링에는 `sealed`를 사용합니다.',
      },
    ],
  },
  java: {
    snippets: [
      {
        id: 'java-record-defensive-copy',
        title: 'record Compact Constructor 검증 및 방어적 복사',
        library: 'java-17',
        description:
          'Compact Constructor에서 null/공백 검증과 `List.copyOf` 방어적 복사를 수행하여 얕은 불변성 함정을 해결합니다.',
        code: `import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

public class RecordImmutabilityDemo {
    public record OrderItem(String name, int price) {
        public OrderItem {
            if (name == null || name.isBlank()) {
                throw new IllegalArgumentException("상품명은 비어 있을 수 없습니다.");
            }
            if (price < 0) {
                throw new IllegalArgumentException("가격은 0 이상이어야 합니다.");
            }
        }
    }

    public record OrderSnapshot(String orderId, List<OrderItem> items) {
        public OrderSnapshot {
            Objects.requireNonNull(orderId, "orderId는 필수입니다.");
            items = List.copyOf(items); // 외부 가변 리스트 수정 차단 (불변 복사본)
        }
    }

    public static void main(String[] args) {
        List<OrderItem> source = new ArrayList<>();
        source.add(new OrderItem("Keyboard", 120000));

        OrderSnapshot snapshot = new OrderSnapshot("ORD-01", source);
        source.add(new OrderItem("Mouse", 45000)); // 원본 변경

        System.out.println("snapshot.items().size() = " + snapshot.items().size()); // 1 유지
        System.out.println(snapshot); // 자동 생성된 toString()
    }
}`,
        notes: [
          'List.copyOf(items)는 입력이 null이거나 요소에 null이 포함되어 있으면 NullPointerException을 발생시켜 null 요소 유입도 방지합니다.',
          'snapshot.items().add(...)를 호출하면 불변 리스트이므로 UnsupportedOperationException이 발생합니다.',
        ],
      },
      {
        id: 'java-sealed-composition',
        title: 'sealed interface + permits와 합성(Composition) 기반 계산기',
        library: 'java-17',
        description:
          '닫힌 결제 수단 계층을 `sealed interface`와 `record`로 모델링하고, 할인 정책은 상속 대신 합성을 통해 주입합니다.',
        code: `import java.util.Objects;

public class SealedCompositionDemo {
    public sealed interface Payment permits CardPayment, PointPayment {}
    public record CardPayment(String brand, int amount) implements Payment {}
    public record PointPayment(int points) implements Payment {}

    public interface DiscountPolicy {
        int discount(int rawAmount);
    }

    public static class OrderCalculator {
        private final DiscountPolicy policy; // 상속 대신 합성(Composition)

        public OrderCalculator(DiscountPolicy policy) {
            this.policy = Objects.requireNonNull(policy);
        }

        public int calculate(Payment payment) {
            int raw;
            if (payment instanceof CardPayment card) {
                raw = card.amount();
            } else if (payment instanceof PointPayment pt) {
                raw = pt.points();
            } else {
                throw new IllegalStateException("지원하지 않는 결제 수단");
            }
            return policy.discount(raw);
        }
    }

    public static void main(String[] args) {
        OrderCalculator vipCalc = new OrderCalculator(amt -> (int) (amt * 0.9));
        System.out.println(vipCalc.calculate(new CardPayment("VISA", 10000))); // 9000
    }
}`,
        notes: [
          'DiscountPolicy를 람다나 구현체로 교체할 수 있어 OrderCalculator 코드를 수정하지 않고도 신규 할인 정책을 확장(OCP)할 수 있습니다.',
          'permits 절이 있는 같은 소스 파일 내에서는 permits를 생략할 수도 있지만, 명확한 도메인 계약 표현을 위해 명시하는 것을 권장합니다.',
        ],
      },
    ],
    resultTables: [
      {
        id: 'java-record-vs-class-table',
        title: '일반 class vs record vs sealed 타입 핵심 특성 비교표',
        sourceLibrary: 'java-17',
        description: 'Java 17+ 타입 모델 선택 시 문법 제약 및 자동 생성 기능을 비교한 표입니다.',
        columns: ['구분 항목', '일반 class', 'record (Java 16+)', 'sealed class/interface (Java 17)'],
        rows: [
          ['상속(`extends`)', '단일 상속 가능', '불가 (`java.lang.Record` 고정)', '허용 (`permits` 하위 타입 한정)'],
          ['하위 타입 제약', 'final 아니면 자유', '암묵적 `final` (확장 불가)', '하위 타입 `final/sealed/non-sealed` 필수'],
          ['필드 가변성', '가변/불변 자유 선언', '모든 컴포넌트 `private final`', '선언 방식에 따름'],
          ['자동 생성 메서드', '직접 구현 필요', '`equals`/`hashCode`/`toString`/접근자', '직접 또는 하위 record 위임'],
        ],
        interpretationPoints: [
          '`record`는 값 기반 동등성(`equals`/`hashCode`)이 자동 제공되므로 `HashSet`/`HashMap` 키로 곧바로 쓰기 좋지만, 내부에 가변 `List`가 있다면 `List.copyOf`가 필수입니다.',
          '`sealed`는 계층 자체를 닫아 예측 가능한 도메인 분기를 만들고, `record` 구현체와 조합할 때 가장 깔끔한 불변 대수적 데이터 타입을 이룹니다.',
        ],
      },
      {
        id: 'java-oop-runtime-table',
        title: 'OrderSummary 방어적 복사 & 합성 할인 실행 결과표',
        sourceLibrary: 'java-17',
        description: '외부 리스트 변조 시도와 `OrderCalculator` 실행 결과를 추적한 표입니다.',
        columns: ['시나리오', '호출 코드', '실행 결과', '설계 포인트'],
        rows: [
          ['원본 리스트 변조 후 조회', 'mutableItems.add("X"); order.items()', '["Book", "Pen"] 유지', 'Compact Constructor `List.copyOf`'],
          ['반환된 record 리스트 수정', 'order.items().add("Y")', 'UnsupportedOperationException', '수정 불가 불변 리스트 반환'],
          ['공백 ID 생성 시도', 'new OrderSummary(" ", ...)', 'IllegalArgumentException', '생성 시점 도메인 불변식 검증'],
          ['10% 할인 합성 계산', 'calc.finalAmount(CardPayment(10000))', 9000, '런타임 전략 객체 교체 가능'],
        ],
        interpretationPoints: [
          '불변 객체는 생성 시점에 Compact Constructor로 검증과 방어적 복사를 끝내므로 이후 스레드 안전성과 예측 가능성이 보장됩니다.',
          '합성 구조에서는 `DiscountPolicy` 구현체만 갈아끼워 테스트 목(Mock) 주입과 단위 테스트가 훨씬 단순해집니다.',
        ],
      },
    ],
  },
  practiceMissions: [
    {
      id: 'mission-java-oop-record-sealed',
      title: 'record 방어적 복사 + sealed 결제 모델 + 합성 계산기 완성',
      difficulty: 'intermediate',
      description:
        '닫힌 결제 수단 계층(`sealed interface PaymentMethod`)을 정의하고, `OrderSummary` record의 얕은 불변성 버그를 `List.copyOf`와 유효성 검증으로 보완한 뒤, `OrderCalculator`가 합성을 통해 `DiscountPolicy`를 사용하도록 완성하세요.',
      starterCode: `import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

public class Main {
    // TODO 1: CardPayment, BankTransfer, PointPayment 3종만 허용하는 sealed interface를 정의하세요.
    interface PaymentMethod {}

    record CardPayment(String brand, int amount) implements PaymentMethod {}
    record BankTransfer(String bank, int amount) implements PaymentMethod {}
    record PointPayment(int points) implements PaymentMethod {}

    // TODO 2: Compact Constructor에서 orderId 공백 검증 및 items 방어적 복사(List.copyOf)를 추가하세요.
    record OrderSummary(String orderId, List<String> items, PaymentMethod payment) {
    }

    interface DiscountPolicy {
        int apply(int rawAmount);
    }

    static class OrderCalculator {
        // TODO 3: DiscountPolicy를 생성자 주입(합성)으로 받아 finalAmount를 계산하세요.
        int finalAmount(PaymentMethod payment) {
            return 0;
        }
    }

    public static void main(String[] args) {
        List<String> mutableItems = new ArrayList<>(List.of("Book", "Pen"));
        OrderSummary order = new OrderSummary("ORD-101", mutableItems, new CardPayment("VISA", 10000));
        mutableItems.add("HackedItem");
        System.out.println("orderItems=" + order.items());

        // OrderCalculator calc = new OrderCalculator(amount -> (int) (amount * 0.9));
        // System.out.println("discounted=" + calc.finalAmount(order.payment()));
    }
}`,
      testCases: [
        {
          id: 'tc-u2-defensive-copy',
          name: 'record 방어적 복사 유지 검증',
          input: 'mutableItems.add("HackedItem") 후 order.items()',
          expectedOutput: 'orderItems=[Book, Pen]',
          scenario: '생성 후 원본 ArrayList를 수정해도 OrderSummary 내부 목록은 변하지 않아야 합니다.',
        },
        {
          id: 'tc-u2-sealed-hierarchy',
          name: 'sealed interface permits 제한 검증',
          input: 'sealed interface PaymentMethod permits CardPayment, BankTransfer, PointPayment',
          expectedOutput: '허용된 3개 record 외 임의 구현 차단',
          scenario: '결제 수단 계층이 sealed + permits로 닫혀 있어야 합니다.',
        },
        {
          id: 'tc-u2-composition',
          name: '합성 기반 할인 계산 검증',
          input: 'OrderCalculator(amount -> (int) (amount * 0.9)), CardPayment("VISA", 10000)',
          expectedOutput: 'discounted=9000',
          scenario: 'main 메서드의 주석을 해제하고 생성자 주입된 DiscountPolicy를 통해 9000을 출력해야 합니다.',
        },
      ],
      validationRules: [
        {
          id: 'rule-u2-sealed-permits',
          label: 'sealed interface와 permits 키워드 선언',
          pattern: 'sealed\\s+interface\\s+PaymentMethod\\s+permits\\b',
          feedback: '`PaymentMethod`를 `sealed interface PaymentMethod permits CardPayment, BankTransfer, PointPayment` 형태로 선언하세요.',
        },
        {
          id: 'rule-u2-list-copyof',
          label: 'Compact Constructor에서 List.copyOf() 방어적 복사',
          pattern: 'items\\s*=\\s*List\\.copyOf\\s*\\(\\s*items\\s*\\)',
          feedback: '`OrderSummary` Compact Constructor 안에서 `items = List.copyOf(items);`를 수행하세요.',
        },
        {
          id: 'rule-u2-blank-check',
          label: 'orderId 공백/null 검증 로직',
          pattern: 'isBlank\\s*\\(\\)|Objects\\.requireNonNull',
          feedback: '`orderId`의 null 또는 공백(`isBlank()`) 여부를 검증해 잘못된 상태 생성을 막으세요.',
        },
        {
          id: 'rule-u2-composition-field',
          label: 'OrderCalculator 내 DiscountPolicy 합성 필드 및 생성자 주입',
          pattern: 'private\\s+final\\s+DiscountPolicy[\\s\\S]*?OrderCalculator\\s*\\(\\s*DiscountPolicy',
          feedback: '`OrderCalculator`에 `private final DiscountPolicy` 필드와 생성자 주입을 구현하고 `main` 테스트 주석을 해제하세요.',
        },
      ],
      solutionCode: `import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

public class Main {
    sealed interface PaymentMethod permits CardPayment, BankTransfer, PointPayment {}

    record CardPayment(String brand, int amount) implements PaymentMethod {}
    record BankTransfer(String bank, int amount) implements PaymentMethod {}
    record PointPayment(int points) implements PaymentMethod {}

    record OrderSummary(String orderId, List<String> items, PaymentMethod payment) {
        OrderSummary {
            if (orderId == null || orderId.isBlank()) {
                throw new IllegalArgumentException("orderId must not be blank");
            }
            Objects.requireNonNull(payment, "payment must not be null");
            items = List.copyOf(items);
        }
    }

    interface DiscountPolicy {
        int apply(int rawAmount);
    }

    static class OrderCalculator {
        private final DiscountPolicy discountPolicy;

        OrderCalculator(DiscountPolicy discountPolicy) {
            this.discountPolicy = Objects.requireNonNull(discountPolicy);
        }

        int finalAmount(PaymentMethod payment) {
            int raw;
            if (payment instanceof CardPayment card) {
                raw = card.amount();
            } else if (payment instanceof BankTransfer bank) {
                raw = bank.amount();
            } else if (payment instanceof PointPayment pt) {
                raw = pt.points();
            } else {
                throw new IllegalStateException("Unsupported payment");
            }
            return discountPolicy.apply(raw);
        }
    }

    public static void main(String[] args) {
        List<String> mutableItems = new ArrayList<>(List.of("Book", "Pen"));
        OrderSummary order = new OrderSummary("ORD-101", mutableItems, new CardPayment("VISA", 10000));
        mutableItems.add("HackedItem");
        System.out.println("orderItems=" + order.items());

        OrderCalculator calc = new OrderCalculator(amount -> (int) (amount * 0.9));
        System.out.println("discounted=" + calc.finalAmount(order.payment()));
    }
}`,
      solutionExplanation:
        '`sealed interface PaymentMethod`와 `permits`로 허용 가능한 결제 도메인을 3가지 `record`로 제한해 계층 안정성을 확보했습니다. `OrderSummary`의 Compact Constructor는 `List.copyOf(items)`로 방어적 복사를 수행해 얕은 불변성 함정을 해결하며, `OrderCalculator`는 상속 대신 `DiscountPolicy`를 생성자 주입(합성)으로 받아 정책 교체가 유연합니다.',
    },
  ],
};
