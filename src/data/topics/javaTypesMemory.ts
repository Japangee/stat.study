import type { Topic } from '@/types/content';

export const javaTypesMemoryTopic: Topic = {
  id: 'java-types-memory',
  order: 1,
  subject: 'java',
  category: 'java-memory',
  title: 'Java 기본 타입, 참조와 메모리 구조',
  titleEn: 'Primitive Types, References & JVM Memory (Stack/Heap & String Pool)',
  summary:
    'JVM Stack과 Heap 영역의 역할, 8대 기본 타입과 Wrapper 캐싱(-128~127), String Pool 불변성, Pass-by-Value 참조 복사 원리 및 BigDecimal 정밀도 처리를 정리합니다.',
  tags: ['Stack·Heap', 'String Pool', 'Integer 캐시', 'Pass-by-Value', 'BigDecimal'],
  theory: {
    overview:
      'Java 프로그램의 메모리 안정성과 성능은 값이 JVM Stack 프레임에 직접 저장되는지(기본 타입과 참조 변수), 아니면 Heap 영역에 객체로 할당되어 참조(주소값)로 접근되는지(참조 타입)를 구분하는 데서 출발합니다. 특히 String Constant Pool 재사용, Wrapper 오토박싱/언박싱, Pass-by-Value 매개변수 전달 방식은 실무 버그와 기술 면접에서 가장 빈번하게 다뤄지는 핵심 개념입니다.',
    keyPoints: [
      'Stack 영역은 스레드마다 독립적으로 생성되며 메서드 호출 시 Stack Frame(지역 변수, 기본 타입 값, Heap 객체 참조 주소)이 Push/Pop됩니다.',
      'Heap 영역은 모든 스레드가 공유하며 `new`로 생성된 객체·배열이 저장됩니다. Java 7부터 String Constant Pool도 PermGen이 아닌 Heap 영역에 위치하여 GC 대상이 됩니다.',
      '문자열 리터럴(`"hello"`)은 String Pool에 캐싱되어 동일 참조를 공유하지만, `new String("hello")`는 매번 Heap에 새 객체를 생성합니다. 내용 비교는 항상 `.equals()` 또는 `Objects.equals()`를 사용해야 합니다.',
      '래퍼 클래스 `Integer`는 `-128 ~ 127` 범위를 `IntegerCache`에 캐싱하므로 `Integer.valueOf(100) == Integer.valueOf(100)`은 `true`이지만 `200`에서는 `false`가 됩니다.',
      'Java는 기본 타입이든 객체 참조든 예외 없이 **Pass-by-Value**입니다. 메서드에 참조 변수를 넘기면 객체 자체가 아니라 "참조 주소값의 복사본"이 전달됩니다.',
    ],
    formulas: [],
    assumptions: [
      '지역 변수 중 기본 타입(Primitive)은 초기화하지 않으면 컴파일 에러가 발생하지만, 객체 필드(Heap)는 타입별 기본값(`0`, `false`, `null`)으로 자동 초기화됩니다.',
      'Java 9+ Compact Strings는 ASCII 범위 문자열을 `byte[]`에 Latin-1(1바이트)로 저장하고, 한글 등 비-Latin-1 문자가 포함되면 UTF-16(2바이트) 인코딩 플래그를 사용합니다.',
      '금액·비율 등 정확한 십진 소수 연산에는 이진 부동소수점 오차가 있는 `double` 대신 `new BigDecimal("0.1")`(문자열 생성자)을 사용해야 합니다.',
    ],
    examTraps: [
      {
        id: 'trap-java-string-equality',
        title: 'String == 연산자와 new String() / intern() 함정',
        trap: '두 문자열 내용이 같으면 `s1 == s2`도 항상 `true`라고 생각하거나, `new String("abc")`도 String Pool에 들어가 같은 주소를 가리킨다고 오해합니다.',
        correction:
          '리터럴 `"abc"`끼리는 String Pool의 동일 객체를 가리켜 `==`가 `true`이지만, `new String("abc")`는 Heap에 별도 인스턴스를 생성하므로 `==`는 `false`입니다. `.intern()`을 호출해야 Pool 참조를 반환하며, 값 비교에는 항상 `.equals()`를 써야 합니다.',
      },
      {
        id: 'trap-java-integer-cache',
        title: 'Integer 캐시(-128~127) 및 Auto-unboxing NPE 함정',
        trap: '`Integer a = 127; Integer b = 127;`에서 `a == b`가 `true`인 것을 보고 `Integer`도 `==`로 비교할 수 있다고 생각합니다.',
        correction:
          '`IntegerCache`는 `-128 ~ 127` 범위만 캐싱하므로 `128` 이상에서는 새 `Integer` 객체가 생성되어 `==`가 `false`가 됩니다. 또한 `Integer x = null;`을 `int y = x;` 또는 `x == 10`으로 언박싱하면 `NullPointerException`이 발생합니다.',
      },
      {
        id: 'trap-java-pass-by-value',
        title: '객체 전달을 Pass-by-Reference로 오해하는 함정',
        trap: '메서드에 리스트나 객체를 전달한 뒤 매개변수에 `list = new ArrayList<>()`처럼 새 객체를 재할당하면 호출자 쪽 변수도 바뀐다고 생각합니다.',
        correction:
          'Java는 참조 주소값을 복사해서 전달(**Pass-by-Value**)하므로, `param.add(...)`처럼 참조가 가리키는 Heap 객체 내부 상태는 변경되지만 `param = new ...` 재할당은 호출자 변수에 전혀 영향을 주지 않습니다.',
      },
      {
        id: 'trap-java-double-bigdecimal',
        title: '반복문 String += 결합과 new BigDecimal(0.1) 함정',
        trap: '루프 안에서 `str += item`으로 문자열을 이어 붙이거나, 정확한 소수 계산을 위해 `new BigDecimal(0.1)`을 사용합니다.',
        correction:
          '불변 `String`을 루프에서 `+`로 반복 결합하면 매 회차 새 객체가 생성되므로 `StringBuilder`를 사용해야 합니다(단, `"a" + "b"` 같은 리터럴 상수 결합은 컴파일 타임에 폴딩됨). 또한 `new BigDecimal(0.1)`은 이미 오차가 섞인 `double` 값을 그대로 받으므로 반드시 `new BigDecimal("0.1")`을 사용해야 합니다.',
      },
    ],
    nuanceComparisons: [
      {
        id: 'nuance-java-primitive-wrapper',
        leftLabel: 'Primitive (`int`, `boolean`, `double`)',
        rightLabel: 'Wrapper (`Integer`, `Boolean`, `Double`)',
        difference:
          '기본 타입은 Stack(또는 객체 내부)에 값 자체를 저장해 `null`이 불가하고 언박싱 오버헤드가 없습니다. 래퍼 타입은 Heap 객체 참조를 가지며 `null` 표현과 제네릭(`List<Integer>`) 사용이 가능합니다.',
        whenToUse:
          '고성능 수치 연산·루프 변수에는 기본 타입을, 컬렉션 요소·Optional/Nullable 도메인 필드에는 래퍼 타입을 사용합니다.',
      },
      {
        id: 'nuance-java-string-builder',
        leftLabel: '`String` (불변 · String Pool)',
        rightLabel: '`StringBuilder` (가변 · 버퍼)',
        difference:
          '`String`은 내부 배열이 `final`로 불변이라 Thread-safe하고 Pool 캐싱이 가능하지만 수정 시 새 객체를 만듭니다. `StringBuilder`는 내부 버퍼를 직접 수정해 반복 결합 시 `O(N)` 성능을 제공합니다(단일 스레드용; 멀티스레드 동기화는 `StringBuffer`).',
        whenToUse:
          '고정 문자열·키·메시지 전달에는 `String`을, 반복문이나 조건 분기에서 동적으로 문자열을 조립할 때는 `StringBuilder`를 사용합니다.',
      },
      {
        id: 'nuance-java-stack-heap',
        leftLabel: 'JVM Stack 영역',
        rightLabel: 'JVM Heap 영역',
        difference:
          'Stack은 스레드별 전용 공간으로 LIFO 스코프 종료 시 즉시 회수되며 크기가 작습니다. Heap은 전 스레드 공유 공간으로 가비지 컬렉터(GC)가 미참조 객체를 수거합니다.',
        whenToUse:
          '지역 변수와 메서드 실행 흐름 분석은 Stack 프레임 기준으로, 객체 생존 주기와 메모리 누수·동시성 공유 위험은 Heap 기준으로 추적합니다.',
      },
    ],
  },
  java: {
    snippets: [
      {
        id: 'java-string-pool-wrapper-cache',
        title: 'String Pool vs new String() 및 Integer 캐시 비교',
        library: 'java-core',
        description:
          '동일 리터럴 참조, Heap 신규 할당 객체, `.intern()`, 그리고 Wrapper `-128~127` 캐시 경계값을 확인합니다.',
        code: `import java.util.Objects;

public class MemoryEqualityDemo {
    public static void main(String[] args) {
        String literal1 = "java";
        String literal2 = "java";
        String heapObj = new String("java");
        String interned = heapObj.intern();

        System.out.println("literal == literal2 : " + (literal1 == literal2)); // true
        System.out.println("literal == heapObj  : " + (literal1 == heapObj));  // false
        System.out.println("literal == interned : " + (literal1 == interned)); // true
        System.out.println("Objects.equals      : " + Objects.equals(literal1, heapObj)); // true

        Integer c1 = 127;
        Integer c2 = 127;
        Integer o1 = 128;
        Integer o2 = 128;

        System.out.println("127 == 127 : " + (c1 == c2)); // true (IntegerCache)
        System.out.println("128 == 128 : " + (o1 == o2)); // false (서로 다른 Heap 객체)
        System.out.println("128 equals : " + o1.equals(o2)); // true
    }
}`,
        notes: [
          '컴파일 타임 상수 표현식("ja" + "va")은 컴파일러가 "java" 리터럴로 폴딩하므로 String Pool 동일 참조가 됩니다.',
          'Wrapper 비교는 크기와 무관하게 항상 Objects.equals(a, b)를 사용해 NPE와 캐시 경계 버그를 동시에 차단하세요.',
        ],
      },
      {
        id: 'java-pass-by-value-bigdecimal',
        title: 'Pass-by-Value 참조 재할당 vs 상태 변경 & BigDecimal',
        library: 'java-core',
        description:
          '메서드 내부에서의 참조 재할당과 객체 내부 변경의 차이, 그리고 금융/정밀 수치 계산용 BigDecimal 사용법을 확인합니다.',
        code: `import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

public class ReferenceAndPrecisionDemo {
    static void mutateAndReassign(List<String> list) {
        list.add("inside-mutate");     // 호출자와 같은 Heap 리스트 수정
        list = new ArrayList<>();      // 지역 복사본 참조만 새 객체로 변경
        list.add("reassigned-only");   // 호출자 리스트에 영향 없음
    }

    public static void main(String[] args) {
        List<String> items = new ArrayList<>();
        items.add("initial");
        mutateAndReassign(items);
        System.out.println("items = " + items); // [initial, inside-mutate]

        double binaryFloat = 0.1 + 0.2;
        BigDecimal exact = new BigDecimal("0.1").add(new BigDecimal("0.2"));
        System.out.println("double     = " + binaryFloat); // 0.30000000000000004
        System.out.println("BigDecimal = " + exact);       // 0.3
    }
}`,
        notes: [
          '불변 객체(String, Integer, LocalDate, record)는 내부 상태 변경 메서드 자체가 없으므로 메서드에 넘겨도 안전합니다.',
          'BigDecimal 생성 시 new BigDecimal(0.1) 대신 반드시 문자열 생성자 또는 BigDecimal.valueOf(double)을 사용하세요.',
        ],
      },
    ],
    resultTables: [
      {
        id: 'java-memory-trace-table',
        title: '참조/동등성 비교 연산 결과표 (String & Integer)',
        sourceLibrary: 'java-core',
        description:
          '동일한 내용의 문자열과 정수를 다양한 방식으로 생성했을 때 참조 비교(`==`)와 값 비교(`.equals`) 결과입니다.',
        columns: ['표현식', '메모리 위치(Heap/Pool)', '== 결과', '.equals() 결과', '핵심 원인'],
        rows: [
          ['"java" vs "java"', '동일 String Pool 슬롯', 'true', 'true', '컴파일 상수 리터럴 재사용'],
          ['"java" vs new String("java")', 'String Pool vs 별도 Heap', 'false', 'true', 'new 키워드로 새 인스턴스 할당'],
          ['"java" vs new String("java").intern()', '동일 String Pool 슬롯', 'true', 'true', 'intern()이 Pool 참조 반환'],
          ['Integer(127) vs Integer(127)', 'IntegerCache 재사용', 'true', 'true', '-128~127 범위 캐싱 적중'],
          ['Integer(128) vs Integer(128)', '서로 다른 Heap 객체', 'false', 'true', '캐시 범위 초과로 신규 박싱'],
        ],
        interpretationPoints: [
          '`==` 연산자는 기본 타입에서는 값을 비교하지만, 참조 타입에서는 Stack에 저장된 Heap 메모리 주소(참조 동일성)만 비교합니다.',
          'Integer 캐시 범위(-128~127) 때문에 테스트 데이터(작은 수)에서는 `==`가 우연히 통과하다 운영 환경(큰 ID)에서 장애가 날 수 있으므로 항상 `Objects.equals()`를 사용해야 합니다.',
        ],
      },
      {
        id: 'java-primitive-summary-table',
        title: 'Java 8대 기본 타입(Primitive) 규격 및 기본값 요약표',
        sourceLibrary: 'java-core',
        description:
          '기본 타입의 크기, 필드 자동 초기화 기본값, 대응 Wrapper 클래스 정리표입니다.',
        columns: ['기본 타입', '크기(bits)', '필드 기본값', 'Wrapper 클래스', '캐시 범위'],
        rows: [
          ['byte / short', '8 / 16', '0', 'Byte / Short', '-128 ~ 127'],
          ['int / long', '32 / 64', '0 / 0L', 'Integer / Long', '-128 ~ 127'],
          ['float / double', '32 / 64', '0.0f / 0.0d', 'Float / Double', '캐시 없음'],
          ['char', '16 (UTF-16)', "'\\u0000'", 'Character', '0 ~ 127'],
          ['boolean', '1(논리) / JVM 의존', 'false', 'Boolean', 'TRUE / FALSE 상수'],
        ],
        interpretationPoints: [
          '지역 변수로 선언한 기본 타입은 필드 기본값이 적용되지 않으므로 읽기 전에 반드시 명시적으로 초기화해야 합니다.',
          '`float`/`double`은 IEEE 754 이진 부동소수점이므로 통화/정밀 계산에서는 반드시 `BigDecimal("...")` 또는 정수 단위(원/센트)로 변환해 계산합니다.',
        ],
      },
    ],
  },
  practiceMissions: [
    {
      id: 'mission-java-memory-safety',
      title: '문자열·래퍼 동등성 & 메모리 안전 유틸리티 구현',
      difficulty: 'basic',
      description:
        '아래 `Main.java` 스켈레톤의 4개 메서드를 수정하여 String Pool 참조 비교 버그, Integer 캐시 범위(`200`) 및 `null` 언박싱 NPE, 반복 문자열 결합 성능 저하, 부동소수점 정밀도 오차를 모두 해결하세요.',
      starterCode: `import java.math.BigDecimal;
import java.util.List;
import java.util.Objects;

public class Main {
    // TODO 1: 두 문자열의 내용(null 안전 포함)을 비교하도록 수정하세요. (현재 == 버그)
    public static boolean isSameText(String a, String b) {
        return a == b;
    }

    // TODO 2: -128~127 범위를 넘거나 null이 들어와도 안전하게 값을 비교하세요.
    public static boolean isSameWrapperValue(Integer a, Integer b) {
        return a == b;
    }

    // TODO 3: String += 대신 StringBuilder를 사용해 쉼표(,)로 구분된 문자열을 만드세요.
    public static String joinCsv(List<String> items) {
        String result = "";
        for (int i = 0; i < items.size(); i++) {
            if (i > 0) result += ",";
            result += items.get(i);
        }
        return result;
    }

    // TODO 4: double 오차 없이 BigDecimal(문자열 생성자)로 정확한 총액을 계산하세요.
    public static BigDecimal calculateTotal(String unitPrice, int quantity) {
        double wrong = Double.parseDouble(unitPrice) * quantity;
        return BigDecimal.valueOf(wrong);
    }

    public static void main(String[] args) {
        String s1 = "java";
        String s2 = new String("java");
        System.out.println("sameContent=" + isSameText(s1, s2));
        System.out.println("sameRef=" + (s1 == s2));
        System.out.println("wrapper200=" + isSameWrapperValue(Integer.valueOf(200), Integer.valueOf(200)));
        System.out.println("wrapperNull=" + isSameWrapperValue(null, 200));
        System.out.println("csv=" + joinCsv(List.of("A", "B", "C")));
        System.out.println("total=" + calculateTotal("0.1", 3));
    }
}`,
      testCases: [
        {
          id: 'tc-u1-string',
          name: 'String 내용 비교 vs 참조 비교',
          input: 'isSameText("java", new String("java"))',
          expectedOutput: 'sameContent=true, sameRef=false',
          scenario: 'Heap에 새로 생성된 String 객체도 내용이 같으면 true, null 안전 비교 시 false를 반환해야 합니다.',
        },
        {
          id: 'tc-u1-wrapper',
          name: 'Integer 캐시 경계 초과(200) & null 안전성',
          input: 'isSameWrapperValue(Integer.valueOf(200), Integer.valueOf(200)), (null, 200)',
          expectedOutput: 'wrapper200=true, wrapperNull=false',
          scenario: '캐시 범위(127) 밖의 Integer 비교에서 true를 반환하고 null 입력 시 NPE 없이 false를 반환해야 합니다.',
        },
        {
          id: 'tc-u1-csv-bigdecimal',
          name: 'StringBuilder CSV 결합 & BigDecimal 정밀도',
          input: 'joinCsv(List.of("A","B","C")), calculateTotal("0.1", 3)',
          expectedOutput: 'csv=A,B,C, total=0.3',
          scenario: '가변 버퍼로 결합하고 0.1 * 3이 0.30000000000000004가 아닌 정확한 0.3으로 출력되어야 합니다.',
        },
      ],
      validationRules: [
        {
          id: 'rule-u1-objects-equals',
          label: 'Objects.equals() 또는 null 안전 .equals() 사용',
          pattern: 'Objects\\.equals\\s*\\(|\\.equals\\s*\\(',
          feedback: '문자열과 래퍼 객체의 동등성 비교에는 `==` 대신 `Objects.equals(a, b)`를 사용하세요.',
        },
        {
          id: 'rule-u1-no-wrapper-ref-eq',
          label: 'isSameWrapperValue 내 == 참조 비교 제거',
          pattern: 'isSameWrapperValue[\\s\\S]*?return\\s+Objects\\.equals|isSameWrapperValue[\\s\\S]*?!=\\s*null',
          feedback: '`isSameWrapperValue`에서 `a == b`를 제거하고 `Objects.equals(a, b)`로 구현하세요.',
        },
        {
          id: 'rule-u1-stringbuilder',
          label: 'StringBuilder를 이용한 반복 문자열 결합',
          pattern: 'new\\s+StringBuilder\\s*\\(',
          feedback: '`joinCsv` 내부에서 `String +=` 대신 `new StringBuilder()`와 `.append()`를 사용하세요.',
        },
        {
          id: 'rule-u1-bigdecimal',
          label: 'BigDecimal 문자열 생성자 사용',
          pattern: 'new\\s+BigDecimal\\s*\\(\\s*unitPrice\\s*\\)',
          feedback: '`calculateTotal`에서 `Double.parseDouble`을 제거하고 `new BigDecimal(unitPrice)`를 사용하세요.',
        },
      ],
      solutionCode: `import java.math.BigDecimal;
import java.util.List;
import java.util.Objects;

public class Main {
    public static boolean isSameText(String a, String b) {
        return Objects.equals(a, b);
    }

    public static boolean isSameWrapperValue(Integer a, Integer b) {
        return Objects.equals(a, b);
    }

    public static String joinCsv(List<String> items) {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < items.size(); i++) {
            if (i > 0) {
                sb.append(",");
            }
            sb.append(items.get(i));
        }
        return sb.toString();
    }

    public static BigDecimal calculateTotal(String unitPrice, int quantity) {
        return new BigDecimal(unitPrice).multiply(BigDecimal.valueOf(quantity));
    }

    public static void main(String[] args) {
        String s1 = "java";
        String s2 = new String("java");
        System.out.println("sameContent=" + isSameText(s1, s2));
        System.out.println("sameRef=" + (s1 == s2));
        System.out.println("wrapper200=" + isSameWrapperValue(Integer.valueOf(200), Integer.valueOf(200)));
        System.out.println("wrapperNull=" + isSameWrapperValue(null, 200));
        System.out.println("csv=" + joinCsv(List.of("A", "B", "C")));
        System.out.println("total=" + calculateTotal("0.1", 3));
    }
}`,
      solutionExplanation:
        '`Objects.equals(a, b)`는 먼저 `a == b`로 동일 참조/둘 다 null 여부를 확인한 뒤 `a != null && a.equals(b)`를 수행하므로 String Pool 밖 객체, Integer 캐시 범위(128+) 초과 객체, `null` 입력 모두에서 안전합니다. 또한 `StringBuilder`로 O(N) 문자열 조립을 수행하고 `new BigDecimal(unitPrice)`로 부동소수점 반올림 오차를 원천 차단했습니다.',
    },
  ],
};
