import type { QuizQuestion } from '@/types/content';

export const javaOopQuizzes: QuizQuestion[] = [
  {
    id: 'q-joop-01',
    topicId: 'java-oop-modern17',
    subject: 'java',
    type: 'theory',
    difficulty: 'basic',
    question:
      '객체지향 설계에서 구현 상속(`extends`)보다 합성(Composition)을 우선 권장하는 가장 타당한 이유는?',
    options: [
      '합성을 사용하면 Java에서도 다중 클래스 상속(`extends A, B`)이 문법적으로 허용되기 때문이다.',
      '상속은 부모 클래스의 내부 구현 변경이 자식에게 전파되는 강한 결합을 만들지만, 합성은 인터페이스 필드에 위임해 캡슐화와 런타임 전략 교체가 용이하기 때문이다.',
      '합성 구조에서는 `final` 키워드를 전혀 사용할 수 없어 모든 필드를 가변으로 유지할 수 있기 때문이다.',
      '합성을 사용하면 Heap 메모리에 객체가 1개만 생성되어 항상 메모리 사용량이 상속보다 절반 이하로 줄어든다.',
      '상속을 사용하면 다형성(Polymorphism)과 메서드 오버라이딩이 불가능하기 때문이다.',
    ],
    correctIndex: 1,
    explanation:
      '상속은 상위 클래스의 내부 구현 세부사항에 자식이 강하게 결합(취약한 기반 클래스 문제)됩니다. 반면 합성은 인터페이스(`has-a`)를 필드로 주입받아 위임하므로 캡슐화를 지키면서도 런타임에 손쉽게 동작을 교체할 수 있습니다.',
    optionExplanations: [
      '오답: Java는 여전히 단일 클래스 상속만 허용하며, 합성은 상속이 아니라 필드로 다른 객체를 보유해 위임하는 설계 기법입니다.',
      '정답: 합성은 구현 의존성을 낮춰 상위 변경에 강건하며, 생성자 주입을 통해 실행 시점 전략 교체와 테스트 모킹(Mocking)이 유리합니다.',
      '오답: 합성에서도 의존 필드는 일반적으로 `private final` 불변 참조로 선언하는 것이 권장됩니다.',
      '오답: 합성은 위임 대상 객체를 별도로 보유하므로 객체 개수 자체는 상속보다 늘 수 있으나, 유지보수성과 결합도 측면에서 훨씬 유리합니다.',
      '오답: 상속에서도 메서드 오버라이딩과 다형성은 동작하지만, 순수 기능 조합 목적에는 인터페이스 기반 합성이 더 안전합니다.',
    ],
  },
  {
    id: 'q-joop-02',
    topicId: 'java-oop-modern17',
    subject: 'java',
    type: 'theory',
    difficulty: 'basic',
    question:
      'Java 16/17의 `record` 선언(`public record User(String id, String name) {}`)에 대한 설명으로 옳은 것은?',
    options: [
      '`record`는 다른 일반 클래스를 `extends`하여 공통 필드를 물려받을 수 있다.',
      '`record` 본문 내부에 `private int mutableCount;` 같은 추가 인스턴스 필드를 자유롭게 선언할 수 있다.',
      '자동 생성되는 접근자 메서드 이름은 JavaBean 관례를 따라 `getId()`, `getName()`이다.',
      '`record`는 암묵적으로 `final` 클래스이며, 모든 컴포넌트 필드에 대해 생성자, 접근자(`id()`, `name()`), `equals`, `hashCode`, `toString`을 자동 생성한다.',
      '`record`는 `interface`를 `implements`할 수 없다.',
    ],
    correctIndex: 3,
    explanation:
      '`record`는 암묵적 `final`이자 `java.lang.Record`의 하위 타입이므로 다른 클래스를 상속할 수 없고 추가 인스턴스 필드도 가질 수 없습니다(인터페이스 구현과 `static` 필드는 가능). 접근자 이름은 `get` 없이 컴포넌트명 그대로 생성됩니다.',
    optionExplanations: [
      '오답: 모든 `record`는 이미 `java.lang.Record`를 상속하고 암묵적 `final`이므로 다른 클래스를 `extends`할 수 없습니다.',
      '오답: `record`의 상태는 헤더에 선언된 컴포넌트로만 제한되므로 본문 안에 추가 인스턴스 필드를 선언하면 컴파일 에러가 발생합니다(`static` 필드는 가능).',
      '오답: `get` 접두사 없이 컴포넌트 이름 그대로 `user.id()`, `user.name()` 메서드가 자동 생성됩니다.',
      '정답: `record`는 암묵적 `final` 불변 데이터 운반체로 표준 생성자, 컴포넌트명 접근자, 값 기반 `equals`/`hashCode`/`toString`을 자동 제공합니다.',
      '오답: `record`도 `sealed interface Payment`처럼 인터페이스를 `implements`할 수 있습니다.',
    ],
  },
  {
    id: 'q-joop-03',
    topicId: 'java-oop-modern17',
    subject: 'java',
    type: 'theory',
    difficulty: 'intermediate',
    question:
      '`record OrderSummary(String orderId, List<String> items) {}`에서 발생할 수 있는 **얕은 불변성(Shallow Immutability)** 함정과 올바른 해결책은?',
    options: [
      '`record`는 내부적으로 모든 `List` 필드를 자동으로 `List.copyOf` 처리하므로 별도 조치가 필요 없다.',
      '`record`의 `items` 참조는 `final`이지만 가변 `ArrayList`가 전달되면 외부에서 리스트 요소를 추가/삭제할 수 있으므로, Compact Constructor에서 `items = List.copyOf(items);`로 방어적 복사를 해야 한다.',
      'Compact Constructor 내부에서는 매개변수 `items`를 재대입할 수 없으므로 일반 메서드로 매번 복사해야 한다.',
      '모든 `record` 필드 타입을 `ArrayList`로 고정 선언하면 불변성이 보장된다.',
      '필드 앞에 `volatile`을 붙이면 `List` 내부 요소의 변경이 컴파일 타임에 차단된다.',
    ],
    correctIndex: 1,
    explanation:
      '`record`는 참조 필드를 `final`로 만들 뿐 참조 대상 컬렉션/배열 내부까지 불변으로 만들지 못합니다(얕은 불변성). 따라서 Compact Constructor에서 `items = List.copyOf(items);`처럼 방어적 복사를 수행해야 진정한 불변 객체가 됩니다.',
    optionExplanations: [
      '오답: 컴파일러는 컬렉션 필드를 자동 복사하지 않고 넘겨받은 `List` 참조를 그대로 저장합니다.',
      '정답: Compact Constructor에서는 컴포넌트 매개변수를 재할당(`items = List.copyOf(items)`)할 수 있으며, 이후 암묵적 필드 대입이 이루어져 외부 변경과 내부 노출을 모두 차단합니다.',
      '오답: Compact Constructor의 존재 목적 자체가 검증·정규화·방어적 복사 후 매개변수를 재할당해 `this.field`에 반영하도록 하는 것입니다.',
      '오답: `ArrayList`는 대표적인 가변 리스트 구현체이므로 오히려 외부 변조에 취약합니다.',
      '오답: `volatile`은 스레드 간 메모리 가시성 키워드이며 불변성이나 `record` 컴포넌트에 쓰이지 않습니다.',
    ],
  },
  {
    id: 'q-joop-04',
    topicId: 'java-oop-modern17',
    subject: 'java',
    type: 'theory',
    difficulty: 'intermediate',
    question:
      'Java 17의 `sealed` 클래스/인터페이스 계층 설계 시 지켜야 하는 문법 규칙으로 옳은 것은?',
    options: [
      '`sealed class Shape permits Circle` 선언 후 `class Circle extends Shape {}`처럼 하위 클래스에는 아무 제어자도 붙이지 않아야 한다.',
      '`sealed` 타입의 직접 하위 클래스는 반드시 `final`, `sealed`, `non-sealed` 중 하나를 명시해야 한다(단 `record`는 암묵적 `final`).',
      '`permits`에 나열되지 않은 클래스라도 같은 패키지에 속해 있으면 자동으로 `sealed` 클래스를 상속할 수 있다.',
      '`non-sealed`로 선언된 하위 클래스 역시 추가 상속이 영구적으로 금지된다.',
      '`interface`에는 `sealed` 키워드를 붙일 수 없고 `abstract class`에만 사용할 수 있다.',
    ],
    correctIndex: 1,
    explanation:
      '`sealed` 계층은 `permits`에 지정된 타입만 상속·구현을 허용하며, 허용된 직접 하위 클래스는 계층 통제 정책을 이어받기 위해 `final`, `sealed`, `non-sealed` 중 하나를 반드시 선택해야 합니다.',
    optionExplanations: [
      '오답: 직접 하위 클래스에 제어자(`final`/`sealed`/`non-sealed`)가 빠지면 컴파일 에러가 발생합니다.',
      '정답: 직접 하위 클래스는 `final`(종료), `sealed`(재제한), `non-sealed`(봉인 해제) 중 하나를 선언해야 하며 `record`는 이미 `final`이므로 허용됩니다.',
      '오답: 같은 패키지나 같은 모듈에 있더라도 `permits` 목록에 없으면 상속할 수 없습니다(같은 파일 내 선언 시에만 `permits` 생략 가능).',
      '오답: `non-sealed`는 해당 하위 브랜치에서 봉인을 해제하여 이후 일반 클래스처럼 자유롭게 상속을 허용한다는 의미입니다.',
      '오답: `sealed interface`와 `sealed class` 모두 Java 17 정식 스펙으로 지원됩니다.',
    ],
  },
  {
    id: 'q-joop-05',
    topicId: 'java-oop-modern17',
    subject: 'java',
    type: 'theory',
    difficulty: 'intermediate',
    question:
      '일반 `class`에서 `equals()` 메서드만 재정의하고 `hashCode()`를 재정의하지 않았을 때 발생하는 문제로 옳은 것은?',
    options: [
      '컴파일러가 즉시 에러를 발생시켜 빌드가 실패한다.',
      '`a.equals(b)`가 `true`여도 `Object.hashCode()`가 서로 다른 해시값을 반환할 수 있어 `HashSet`에 논리적 중복 객체가 저장되거나 `HashMap` 조회가 실패한다.',
      '`toString()` 호출 시 `StackOverflowError`가 발생한다.',
      '객체가 Stack에 할당되지 못하고 항상 PermGen에 저장된다.',
      '`ArrayList.contains()` 메서드까지도 전혀 동작하지 않게 된다.',
    ],
    correctIndex: 1,
    explanation:
      'Java의 `equals`/`hashCode` 규약상 `a.equals(b)`가 `true`이면 두 객체의 `hashCode()`도 반드시 같아야 합니다. `hashCode()`가 다르면 해시 기반 컬렉션(`HashSet`, `HashMap`)이 서로 다른 버킷을 탐색해 동등한 객체를 찾지 못합니다.',
    optionExplanations: [
      '오답: `hashCode()` 누락은 컴파일 에러가 아니라 런타임 컬렉션 오동작으로 이어지는 잠재적 버그입니다.',
      '정답: 해시 컬렉션은 `hashCode()`로 버킷을 먼저 좁힌 뒤 `equals()`를 호출하므로 `hashCode()`가 일치하지 않으면 중복 제거 및 키 조회가 실패합니다.',
      '오답: `hashCode()` 누락과 `toString()` 재귀 호출은 직접적인 관련이 없습니다.',
      '오답: 메모리 할당 위치는 `hashCode()` 재정의 여부와 무관합니다.',
      '오답: `ArrayList.contains()`는 해시 버킷을 쓰지 않고 순차적으로 `equals()`만 비교하므로 정상 동작합니다.',
    ],
  },
  {
    id: 'q-joop-06',
    topicId: 'java-oop-modern17',
    subject: 'java',
    type: 'theory',
    difficulty: 'basic',
    question:
      '도메인 모델링 시 일반 `interface`와 Java 17 `sealed interface`의 차이와 적절한 선택 기준은?',
    options: [
      '일반 `interface`는 상속 계층이 고정된 경우의 수(예: 결제 결과 `Success | Fail`)에, `sealed interface`는 외부 플러그인의 무제한 확장에 쓴다.',
      '일반 `interface`는 외부 구현 확장이 열려 있는 SPI/전략 계약에 적합하고, `sealed interface`는 허용된 하위 타입 집합이 고정된 닫힌 도메인 모델링에 적합하다.',
      '`sealed interface`에는 추상 메서드를 선언할 수 없고 상수만 정의할 수 있다.',
      '일반 `interface`는 `record`가 구현할 수 없지만 `sealed interface`만 `record` 구현을 허용한다.',
      '`sealed interface`는 런타임 리플렉션으로도 구현 클래스 목록(`getPermittedSubclasses()`)을 확인할 수 없다.',
    ],
    correctIndex: 1,
    explanation:
      '할인 정책(`DiscountPolicy`)이나 플러그인처럼 미래에 외부 구현이 계속 늘어날 수 있는 계약은 일반 `interface`로 열어두고, 결제 수단이나 상태 결과처럼 도메인 내 유한한 케이스를 명확히 통제할 때는 `sealed interface`를 사용합니다.',
    optionExplanations: [
      '오답: 용도가 정반대로 설명되어 있습니다.',
      '정답: 개방형 확장 계약은 일반 `interface`를, 닫힌 유한 도메인 계층(`permits`)은 `sealed interface`를 선택합니다.',
      '오답: `sealed interface`도 일반 인터페이스와 동일하게 추상 메서드, `default` 메서드, `static` 메서드를 모두 선언할 수 있습니다.',
      '오답: `record`는 일반 `interface`와 `sealed interface` 모두 구현할 수 있습니다.',
      '오답: Java 17 `Class.isSealed()` 및 `Class.getPermittedSubclasses()`를 통해 리플렉션으로도 허용 하위 타입을 조회할 수 있습니다.',
    ],
  },
  {
    id: 'q-joop-07',
    topicId: 'java-oop-modern17',
    subject: 'java',
    type: 'output-interpretation',
    difficulty: 'intermediate',
    question:
      '다음 Java 17 코드를 실행했을 때 출력되는 결과(`out1`, `out2`)로 옳은 것은?',
    codeSnippet: `public record Bag(String owner, List<String> items) {
    public Bag {
        items = List.copyOf(items);
    }
}

List<String> src = new ArrayList<>(List.of("Pen"));
Bag bag = new Bag("Kim", src);
src.add("Book");
int out1 = bag.items().size();

String out2;
try {
    bag.items().add("Note");
    out2 = "MODIFIED";
} catch (UnsupportedOperationException e) {
    out2 = "IMMUTABLE";
}
System.out.println(out1 + ":" + out2);`,
    options: [
      '`2:MODIFIED`',
      '`1:MODIFIED`',
      '`2:IMMUTABLE`',
      '`1:IMMUTABLE`',
      '컴파일 에러(Compact Constructor 내부에서 `items` 재할당 불가)',
    ],
    correctIndex: 3,
    explanation:
      'Compact Constructor의 `items = List.copyOf(items);`가 원본 `src`로부터 독립된 불변 리스트 복사본을 만들어 `bag.items`에 저장합니다. 이후 `src.add("Book")`은 `bag.items()`에 영향을 주지 않아 `out1 = 1`이며, `bag.items().add("Note")`는 불변 리스트 수정 시도이므로 `UnsupportedOperationException`이 발생해 `out2 = "IMMUTABLE"`이 됩니다.',
    optionExplanations: [
      '오답: 방어적 복사로 원본 리스트와 분리되었으며, `List.copyOf` 반환 리스트는 수정을 허용하지 않습니다.',
      '오답: `bag.items()`는 `List.copyOf`가 만든 unmodifiable list이므로 `.add()` 시 `UnsupportedOperationException`이 발생합니다.',
      '오답: `src.add("Book")`은 외부 원본 리스트만 변경할 뿐 `Bag` 내부 복사본 크기는 `1`로 유지됩니다.',
      '정답: 방어적 복사로 인해 원본 변조가 차단(`out1=1`)되고 반환 리스트 직접 수정도 예외로 차단(`out2=IMMUTABLE`)되어 `1:IMMUTABLE`이 출력됩니다.',
      '오답: Compact Constructor에서는 컴포넌트 매개변수(`items`)를 검증·정규화한 뒤 재할당하는 것이 표준 문법입니다.',
    ],
  },
  {
    id: 'q-joop-08',
    topicId: 'java-oop-modern17',
    subject: 'java',
    type: 'output-interpretation',
    difficulty: 'basic',
    question:
      '다음 `OrderSummary` & `OrderCalculator` 실행 결과표를 해석한 설명으로 옳지 않은 것은?',
    resultTable: {
      id: 'q-joop-runtime-trace-table',
      title: 'record 방어적 복사 & 합성 할인 실행 결과표',
      sourceLibrary: 'java-17',
      columns: ['시나리오', '실행 결과', '설계 원리'],
      rows: [
        ['원본 리스트 변조 후 order.items()', '["Book", "Pen"] 유지', 'Compact Constructor List.copyOf'],
        ['order.items().add("Hack") 호출', 'UnsupportedOperationException', '수정 불가 불변 컬렉션 반환'],
        ['new OrderSummary(" ", ...)', 'IllegalArgumentException', '생성 시점 불변식 검증'],
        ['OrderCalculator + 10% 정책(10000원)', '9000', '인터페이스 필드 합성(Composition)'],
      ],
      interpretationPoints: [
        'Compact Constructor를 통해 잘못된 상태 생성과 외부 컬렉션 변조를 동시에 방지합니다.',
      ],
    },
    options: [
      '첫 번째 행과 두 번째 행을 종합하면, `OrderSummary`는 입력 리스트와 반환 리스트 양방향 모두에서 외부 변경으로부터 격리되어 있다.',
      '세 번째 행처럼 Compact Constructor에서 불변식을 검증하면 잘못된 `orderId`를 가진 객체가 Heap에 살아남는 것을 막을 수 있다.',
      '네 번째 행의 `OrderCalculator`는 할인 정책을 변경할 때 `OrderCalculator` 클래스를 상속받아 하위 클래스를 계속 만들지 않고도 생성자 주입으로 교체할 수 있다.',
      '두 번째 행에서 `UnsupportedOperationException`이 발생하는 이유는 `order.items()`가 `List.copyOf`로 생성된 불변 리스트이기 때문이다.',
      '네 번째 행에서 10% 외에 20% 정액/정률 할인을 추가하려면 반드시 `sealed interface PaymentMethod`의 `permits` 목록에 할인 클래스를 추가해야 한다.',
    ],
    correctIndex: 4,
    explanation:
      '할인 정책은 `DiscountPolicy` 인터페이스로 분리되어 합성(Composition)되므로, 결제 수단 닫힌 계층(`PaymentMethod`)의 `permits`를 건드리지 않고도 람다나 신규 `DiscountPolicy` 구현체만 주입해 확장할 수 있습니다.',
    optionExplanations: [
      '오답(옳은 설명): 생성 시 `List.copyOf` 방어적 복사 덕분에 원본 리스트 수정과 반환 리스트 수정이 모두 차단됩니다.',
      '오답(옳은 설명): 생성자 시점에 예외를 던지는 fail-fast 검증으로 항상 유효한 불변 객체만 존재하게 됩니다.',
      '오답(옳은 설명): 합성을 통해 전략 객체(`DiscountPolicy`)만 교체하면 되므로 상속 폭발을 피할 수 있습니다.',
      '오답(옳은 설명): `List.copyOf` 반환 객체는 `add`/`remove`/`set` 호출 시 `UnsupportedOperationException`을 던집니다.',
      '정답(옳지 않은 설명): `DiscountPolicy`는 결제 수단(`PaymentMethod`)과 별개의 합성 인터페이스이므로 `PaymentMethod`의 `permits` 목록을 수정할 필요가 없습니다.',
    ],
  },
];
