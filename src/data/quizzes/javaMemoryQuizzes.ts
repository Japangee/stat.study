import type { QuizQuestion } from '@/types/content';

export const javaMemoryQuizzes: QuizQuestion[] = [
  {
    id: 'q-jmem-01',
    topicId: 'java-types-memory',
    subject: 'java',
    type: 'theory',
    difficulty: 'basic',
    question:
      'JVM의 Stack 영역과 Heap 영역 및 변수 초기화 규칙에 대한 설명으로 가장 옳은 것은?',
    options: [
      'Stack 영역은 모든 스레드가 공유하며 가비지 컬렉터(GC)가 주기적으로 지역 변수를 수거한다.',
      '메서드 내부에 선언한 기본 타입 지역 변수도 객체 필드와 마찬가지로 자동으로 0으로 초기화된다.',
      'Heap 영역에 생성된 객체의 인스턴스 필드는 명시적 초기화 전에도 타입별 기본값(0, false, null)을 가지며, 지역 변수는 사용 전 초기화해야 컴파일된다.',
      'String Constant Pool은 Java 8 이후에도 GC 대상이 되지 않는 영구 세대(PermGen) 영역에 고정 배치된다.',
      '참조 변수의 실제 객체 본체는 Stack 프레임 내부에 저장되고 주소값만 Heap에 저장된다.',
    ],
    correctIndex: 2,
    explanation:
      'Stack은 스레드별 전용 영역으로 메서드 호출 종료 시 프레임 단위로 즉시 해제되며 지역 변수는 자동 초기화되지 않습니다. 반면 Heap에 생성되는 객체의 인스턴스 필드는 타입별 기본값으로 초기화되며 String Pool 역시 Java 7부터 Heap에 위치해 GC 대상이 됩니다.',
    optionExplanations: [
      '오답: Stack은 스레드마다 독립적으로 할당되며 메서드 종료 시 자동 Pop되므로 GC 대상이 아닙니다. 모든 스레드가 공유하며 GC가 관리하는 영역은 Heap입니다.',
      '오답: 객체의 인스턴스 필드(Heap)는 기본값으로 초기화되지만, 메서드 내부 지역 변수(Stack)는 초기화하지 않고 읽으면 컴파일 에러가 발생합니다.',
      '정답: Heap 객체 필드는 0/false/null로 자동 초기화되지만 Stack의 지역 변수는 반드시 명시적 초기화 후 사용해야 컴파일됩니다.',
      '오답: String Constant Pool은 Java 7부터 PermGen에서 Heap으로 이동하여 참조되지 않는 문자열 리터럴/intern 객체도 GC 수거 대상이 됩니다.',
      '오답: 정반대입니다. Stack 프레임에는 참조 주소값(Reference)과 기본 타입 값이 저장되고, 실제 객체 인스턴스 본체는 Heap에 할당됩니다.',
    ],
  },
  {
    id: 'q-jmem-02',
    topicId: 'java-types-memory',
    subject: 'java',
    type: 'theory',
    difficulty: 'basic',
    question:
      'Java의 `String` 객체 생성과 `==`, `.equals()`, `.intern()` 동작에 대한 설명으로 옳은 것은?',
    options: [
      '`new String("hello")`도 String Pool에 동일 문자열이 있으면 새 객체를 생성하지 않고 기존 Pool 참조를 반환한다.',
      '문자열 리터럴 `"hello"`와 `new String("hello")`는 내용은 같지만 참조 주소가 달라 `==` 비교 시 `false`가 된다.',
      '런타임에 변수로 결합한 `s1 + s2` 결과는 항상 String Pool의 기존 리터럴과 `==`가 `true`이다.',
      '`String.intern()`은 문자열의 내용을 소문자로 정규화해 새 Heap 객체를 생성한다.',
      '`==` 연산자는 Java에서 모든 `Object` 하위 타입에 대해 자동으로 `.equals()`를 호출하도록 오버로딩되어 있다.',
    ],
    correctIndex: 1,
    explanation:
      '리터럴 `"hello"`는 String Pool 슬롯을 공유하지만 `new String("hello")`는 Heap에 별도 객체를 강제 할당하므로 `==`는 `false`이고 `.equals()`는 `true`입니다.',
    optionExplanations: [
      '오답: `new String(...)`은 String Pool 존재 여부와 무관하게 Heap에 항상 새로운 `String` 인스턴스를 생성합니다.',
      '정답: 리터럴은 String Pool 주소를, `new String`은 별도 Heap 주소를 가리키므로 `==`는 `false`이며 내용 비교는 `.equals()`를 써야 합니다.',
      '오답: 컴파일 타임 리터럴 상수 결합(`"he" + "llo"`)만 상수 폴딩되어 Pool을 재사용하고, 런타임 변수 결합(`s1 + s2`)은 새 Heap `String`을 생성합니다.',
      '오답: `.intern()`은 문자열을 정규화하지 않고 String Pool에 동일 문자열이 있으면 그 Pool 참조를 반환(없으면 등록 후 반환)합니다.',
      '오답: Java는 연산자 오버로딩을 지원하지 않으며 참조 타입의 `==`는 항상 Stack 내 참조 주소 동일성만 비교합니다.',
    ],
  },
  {
    id: 'q-jmem-03',
    topicId: 'java-types-memory',
    subject: 'java',
    type: 'theory',
    difficulty: 'intermediate',
    question:
      '래퍼 클래스 `Integer`의 캐싱(`IntegerCache`)과 오토 언박싱(Auto-unboxing)에 대한 설명으로 옳은 것은?',
    options: [
      '`Integer`는 `-1000 ~ 1000` 범위의 정수를 캐싱하므로 `200`에서도 `==` 비교가 항상 안전하다.',
      '`Integer a = 128; Integer b = 128;`에서 `a == b`는 `true`를 반환한다.',
      '`Integer x = null;` 상태에서 `int y = x;` 또는 `x == 10`을 실행하면 언박싱 과정에서 `NullPointerException`이 발생한다.',
      '`List<int>`처럼 기본 타입을 제네릭 타입 인자로 직접 지정하면 박싱 비용을 완전히 없앨 수 있다.',
      '`Objects.equals(null, Integer.valueOf(200))`을 호출하면 첫 번째 인자가 `null`이므로 `NullPointerException`이 발생한다.',
    ],
    correctIndex: 2,
    explanation:
      '`IntegerCache` 기본 범위는 `-128 ~ 127`입니다. 또한 `null`인 래퍼 객체를 기본 타입으로 언박싱(`x.intValue()` 암묵 호출)하면 `NullPointerException`이 발생합니다.',
    optionExplanations: [
      '오답: 기본 `IntegerCache` 범위는 `-128 ~ 127`이므로 `200`에서는 캐싱이 적용되지 않아 서로 다른 Heap 객체가 생성됩니다.',
      '오답: `128`은 캐시 범위 밖이므로 서로 다른 `Integer` 인스턴스가 생성되어 `a == b`는 `false`입니다.',
      '정답: `null` 참조에 대해 JVM이 자동으로 `.intValue()`를 호출하므로 언박싱 시점에 `NullPointerException`이 발생합니다.',
      '오답: Java 제네릭은 참조 타입만 인자로 받을 수 있으므로 `List<int>`는 컴파일 에러이며 `List<Integer>`를 사용해야 합니다.',
      '오답: `Objects.equals(a, b)`는 내부적으로 `(a == b) || (a != null && a.equals(b))`를 수행하므로 첫 인자가 `null`이어도 예외 없이 `false`를 반환합니다.',
    ],
  },
  {
    id: 'q-jmem-04',
    topicId: 'java-types-memory',
    subject: 'java',
    type: 'theory',
    difficulty: 'intermediate',
    question:
      'Java의 매개변수 전달 방식(Pass-by-Value)에 따라 메서드 내부에서 참조 변수를 다룰 때 나타나는 현상으로 옳은 것은?',
    options: [
      '객체 참조를 전달할 때는 Pass-by-Reference로 동작하므로 메서드 내부에서 `param = new ArrayList<>()`로 재할당하면 호출자 변수도 새 리스트를 가리킨다.',
      '참조 주소값의 복사본이 전달되므로 `param.add("item")`처럼 객체 내부 상태를 변경하면 호출자 쪽에서도 변경이 관측되지만, `param = new ...` 재할당은 호출자에게 영향을 주지 않는다.',
      '`int` 등 기본 타입은 메서드 내부에서 값을 바꿔도 호출자에게 반영되지 않지만, `String`은 메서드 내부에서 `s = s + "!"`를 실행하면 호출자 변수도 바뀐다.',
      '호출자의 참조가 `null`일 때 메서드 내부에서 `param = "init";`을 대입하면 호출자 변수의 `null`이 `"init"`으로 바뀐다.',
      'Stack 오버플로를 막기 위해 모든 객체는 메서드 호출 시 Heap 전체가 깊은 복사(Deep Copy)되어 전달된다.',
    ],
    correctIndex: 1,
    explanation:
      'Java는 기본 타입이든 객체 참조든 항상 **Pass-by-Value**입니다. 참조 변수 전달 시 Stack에 있는 Heap 주소값의 사본이 넘어가므로, 사본 주소로 Heap 객체 상태를 수정하는 것은 공유되지만 사본 참조 변수 자체를 새 객체로 재할당해도 원본 변수는 그대로입니다.',
    optionExplanations: [
      '오답: Java에는 C++의 참조 매개변수(`&`) 같은 Pass-by-Reference가 없으며, 매개변수 재할당은 메서드의 지역 Stack 변수만 변경합니다.',
      '정답: 주소값 사본이 전달되므로 가리키는 Heap 객체 내부 수정(`.add`)은 반영되고, 지역 변수 재할당(`= new`)은 호출자에 영향을 주지 않습니다.',
      '오답: `String`은 불변 객체이며 `s = s + "!"`는 지역 매개변수에 새 문자열 참조를 재할당할 뿐 호출자 변수는 불변입니다.',
      '오답: 지역 매개변수에 새 문자열 참조를 대입해도 호출자의 참조 변수 값은 여전히 `null`입니다.',
      '오답: 객체 본체를 깊은 복사하지 않고 4바이트/8바이트 크기의 참조 주소값만 복사하여 전달합니다.',
    ],
  },
  {
    id: 'q-jmem-05',
    topicId: 'java-types-memory',
    subject: 'java',
    type: 'theory',
    difficulty: 'basic',
    question:
      '수만 회 반복되는 루프에서 문자열을 결합할 때 `String`의 `+=` 연산 대신 `StringBuilder`를 권장하는 이유와 예외 상황으로 옳은 것은?',
    options: [
      '`StringBuilder`는 모든 메서드가 `synchronized`로 동기화되어 있어 `StringBuffer`보다 멀티스레드 환경에서 더 안전하다.',
      '`String`은 불변 객체이므로 루프에서 `+=`를 반복하면 매 반복마다 새 문자열 객체가 할당되어 `O(N^2)` 비용이 발생하지만, `StringBuilder`는 가변 버퍼를 재사용한다.',
      '컴파일 타임 상수 표현식 `"a" + "b" + "c"`도 런타임에 반드시 `StringBuilder` 객체 3개를 생성해 결합한다.',
      '`StringBuilder`는 불변 객체이므로 `.append()` 호출 시 항상 새로운 `StringBuilder` 인스턴스를 반환받아 재대입해야 한다.',
      'Java 9 Compact Strings 이후 `String` 자체가 가변 객체로 변경되어 루프 결합 성능 차이가 완전히 사라졌다.',
    ],
    correctIndex: 1,
    explanation:
      '`String`은 불변(Immutable)이므로 반복문 내 `+=`는 매회 새로운 문자열을 복사·생성해 GC 부담과 `O(N^2)` 시간복잡도를 만듭니다. 단일 스레드 동적 조립에는 `StringBuilder`를 사용하며, `"a" + "b"` 같은 컴파일 상수 결합만 컴파일러가 하나로 폴딩합니다.',
    optionExplanations: [
      '오답: `synchronized`로 동기화되는 것은 `StringBuffer`이며, `StringBuilder`는 비동기라 단일 스레드에서 더 빠릅니다.',
      '정답: `String` 불변성으로 인해 루프 내 `+` 결합 시 중간 문자열 쓰레기가 대량 생성되지만 `StringBuilder`는 내부 `byte[]` 버퍼를 확장·수정합니다.',
      '오답: 리터럴만 있는 상수 표현식 `"a" + "b" + "c"`는 컴파일 타임에 `"abc"` 단일 리터럴로 합쳐집니다(Constant Folding).',
      '오답: `StringBuilder`는 가변 객체이며 `.append()`는 메서드 체이닝 편의를 위해 자기 자신(`this`)을 반환합니다.',
      '오답: Compact Strings는 내부 저장 인코딩을 `char[]`에서 `byte[] + coder`로 최적화한 것일 뿐 `String`의 불변성은 동일합니다.',
    ],
  },
  {
    id: 'q-jmem-06',
    topicId: 'java-types-memory',
    subject: 'java',
    type: 'theory',
    difficulty: 'intermediate',
    question:
      '금융 금액 등 정확한 십진 소수 연산을 위해 `BigDecimal`을 사용할 때 반드시 피해야 할 패턴과 올바른 대안으로 옳은 것은?',
    options: [
      '`new BigDecimal("0.1")`은 문자열 파싱 오버헤드로 오차가 생기므로 `new BigDecimal(0.1)`을 사용해야 한다.',
      '`new BigDecimal(0.1)`은 이미 IEEE 754 이진 근사 오차가 포함된 `double` 값을 그대로 변환하므로, `new BigDecimal("0.1")`처럼 문자열 생성자를 사용해야 한다.',
      '`double` 타입 변수끼리의 덧셈 `0.1 + 0.2`는 JVM에서 자동으로 십진수로 반올림되어 정확히 `0.3`이 된다.',
      '`BigDecimal`은 가변 객체이므로 `.add()` 호출 후 반환값을 무시해도 원래 변수의 값이 갱신된다.',
      '`float`는 `double`보다 비트 수가 적어 십진수 `0.1`을 오차 없이 정확하게 표현한다.',
    ],
    correctIndex: 1,
    explanation:
      '`double` 리터럴 `0.1` 자체에 이진 부동소수점 근사 오차가 들어 있으므로 `new BigDecimal(0.1)`은 `0.10000000000000000555...`를 생성합니다. 정확한 소수 표현을 위해서는 `new BigDecimal("0.1")`을 써야 합니다.',
    optionExplanations: [
      '오답: 정반대입니다. `new BigDecimal(0.1)`이 `double` 근사 오차를 그대로 끌어안는 전형적인 함정입니다.',
      '정답: 문자열 생성자 `new BigDecimal("0.1")`을 사용해야 이진 부동소수점 변환 오차 없이 정확한 십진수 `0.1`을 표현합니다.',
      '오답: `0.1 + 0.2`는 `double` 연산에서 `0.30000000000000004`가 됩니다.',
      '오답: `BigDecimal` 역시 `String`과 마찬가지로 불변 객체이므로 `.add()` 등의 연산 결과를 새 변수로 받아야 합니다.',
      '오답: `float`(32비트)와 `double`(64비트) 모두 IEEE 754 이진 부동소수점이므로 `0.1`을 정확히 표현하지 못합니다.',
    ],
  },
  {
    id: 'q-jmem-07',
    topicId: 'java-types-memory',
    subject: 'java',
    type: 'output-interpretation',
    difficulty: 'intermediate',
    question:
      '다음 Java 17 코드를 실행했을 때 콘솔에 출력되는 결과(`r1`, `r2`, `r3`, `r4`)를 순서대로 옳게 짝지은 것은?',
    codeSnippet: `String a = "java";
String b = "ja" + "va";
String c = new String("java");

Integer x1 = 127;
Integer x2 = 127;
Integer y1 = 128;
Integer y2 = 128;

boolean r1 = (a == b);
boolean r2 = (a == c);
boolean r3 = (x1 == x2);
boolean r4 = (y1 == y2);
System.out.println(r1 + "," + r2 + "," + r3 + "," + r4);`,
    options: [
      '`true,true,true,true`',
      '`true,false,true,false`',
      '`false,false,true,false`',
      '`true,false,false,false`',
      '`true,false,true,true`',
    ],
    correctIndex: 1,
    explanation:
      '`"ja" + "va"`는 컴파일 타임 상수 폴딩으로 `"java"` 리터럴과 같은 String Pool 주소를 가리켜 `r1=true`입니다. `new String("java")`는 별도 Heap 객체이므로 `r2=false`입니다. `Integer` `127`은 캐시 범위(`-128~127`) 안이라 `r3=true`, `128`은 범위 밖이라 `r4=false`입니다.',
    optionExplanations: [
      '오답: `new String("java")`는 Pool 참조를 재사용하지 않고 새 Heap 객체를 만들므로 `r2`는 `false`이며, `128`은 캐시 범위 밖이라 `r4`도 `false`입니다.',
      '정답: 컴파일 상수 폴딩(`r1=true`), `new String` 별도 할당(`r2=false`), `-128~127` 캐시 적중(`r3=true`), 캐시 초과(`r4=false`)로 `true,false,true,false`가 출력됩니다.',
      '오답: `"ja" + "va"`는 런타임 변수가 아닌 리터럴 결합이므로 컴파일러가 `"java"` 상수로 합쳐 `r1`은 `true`입니다.',
      '오답: `127`은 `IntegerCache` 범위(`-128~127`)에 포함되므로 `x1 == x2` (`r3`)는 `true`입니다.',
      '오답: `128`은 `IntegerCache` 최대값 `127`을 초과해 서로 다른 `Integer` 인스턴스가 생성되므로 `r4`는 `false`입니다.',
    ],
  },
  {
    id: 'q-jmem-08',
    topicId: 'java-types-memory',
    subject: 'java',
    type: 'output-interpretation',
    difficulty: 'basic',
    question:
      '다음 참조/동등성 비교 결과표와 Pass-by-Value 원리를 바탕으로 올바르게 해석한 것을 고르세요.',
    resultTable: {
      id: 'q-jmem-trace-table',
      title: '문자열·래퍼 비교 연산 추적표',
      sourceLibrary: 'java-core',
      columns: ['비교 대상', '== 결과', '.equals() 결과', '메모리 상태'],
      rows: [
        ['"java" vs "java"', 'true', 'true', 'String Pool 동일 객체 공유'],
        ['"java" vs new String("java")', 'false', 'true', 'Pool vs 별도 Heap 인스턴스'],
        ['"java" vs new String("java").intern()', 'true', 'true', 'intern()으로 Pool 참조 획득'],
        ['Integer(200) vs Integer(200)', 'false', 'true', 'IntegerCache(-128~127) 범위 초과'],
      ],
      interpretationPoints: [
        '객체 동등성은 참조(`==`)가 아니라 값(`.equals()` / `Objects.equals()`)으로 판별해야 합니다.',
      ],
    },
    options: [
      '네 번째 행의 `Integer(200)` 비교에서 `==`가 `false`인 이유는 값 `200` 자체가 서로 다른 숫자로 인식되기 때문이다.',
      '두 번째 행처럼 `new String("java")`는 내용은 같아도 별도 Heap 주소를 가지므로 값 비교 시 `Objects.equals()`를 써야 한다.',
      '세 번째 행의 `.intern()`은 기존 Heap 객체의 내용만 비우고 Stack에 새 기본 타입을 생성한다.',
      '첫 번째 행과 두 번째 행을 볼 때 리터럴과 `new String` 모두 `==` 연산을 우선 사용하는 것이 메모리 안전하다.',
      '표의 모든 행에서 `==`가 `false`인 경우 `NullPointerException`이 함께 발생한다.',
    ],
    correctIndex: 1,
    explanation:
      '표에서 보듯 `"java"`와 `new String("java")`, 그리고 캐시 밖 `Integer(200)`은 내용은 같아도 Heap 주소가 달라 `==`가 `false`를 반환합니다. 따라서 내용 동등성 판단에는 항상 `Objects.equals()`를 사용해야 합니다.',
    optionExplanations: [
      '오답: `.equals()` 결과는 `true`이므로 값은 같으며, 단지 캐시 범위(-128~127) 밖이라 서로 다른 Heap 주소에 할당되어 `==`만 `false`입니다.',
      '정답: 참조 주소가 달라도 논리적 값 동등성을 안전하게 판별하기 위해 `Objects.equals()` 또는 `.equals()`를 사용해야 합니다.',
      '오답: `.intern()`은 String Pool에 동일 문자열이 존재하면 Pool 내 참조를 반환하는 메서드입니다.',
      '오답: 참조 비교(`==`)를 값 비교 용도로 사용하면 캐시/생성 방식에 따라 버그가 발생하므로 `.equals()`/`Objects.equals()`가 안전합니다.',
      '오답: 양쪽 참조가 모두 non-null 객체인 경우 `==` 비교는 `NullPointerException`을 던지지 않고 단순히 `false`를 반환합니다.',
    ],
  },
];
