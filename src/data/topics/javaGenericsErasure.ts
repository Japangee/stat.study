import type { Topic } from '@/types/content';

export const javaGenericsErasureTopic: Topic = {
  id: 'java-generics-erasure',
  order: 5,
  subject: 'java',
  category: 'java-generics',
  title: '제네릭과 타입 소거',
  titleEn: 'Generics, Invariance, Wildcards (PECS) & Type Erasure',
  summary:
    '배열 공변성과 제네릭 불공변성의 차이, Producer-Extends / Consumer-Super(PECS) 와일드카드 설계 원칙, 그리고 Type Erasure(타입 소거)로 인한 컴파일·런타임 제약을 정리합니다.',
  tags: ['불공변성', 'PECS', '와일드카드', 'Type Erasure', 'SafeVarargs'],
  theory: {
    overview:
      'Java 제네릭은 컴파일 타임에 타입 오류를 검출하고 불필요한 형변환을 제거해 주는 핵심 기능입니다. 제네릭 타입은 기본적으로 **불공변(Invariant)**이므로 유연한 API 설계를 위해 공변(`? extends T`)과 반공변(`? super T`) 와일드카드를 활용하는 **PECS 원칙**을 이해해야 하며, 하위 호환성을 위해 바이트코드에서 타입 인자가 지워지는 **Type Erasure**의 한계를 명확히 알아야 합니다.',
    keyPoints: [
      '배열(`Integer[]`)은 **공변(Covariant)**이라 `Number[]`에 대입 가능하지만, 잘못된 타입을 넣으면 런타임에 `ArrayStoreException`이 발생합니다. 반면 제네릭(`List<Integer>`)은 **불공변(Invariant)**이라 `List<Number>`에 대입할 수 없으며 컴파일 타임에 타입 안전성을 보장합니다.',
      '**PECS (Producer-Extends, Consumer-Super)**: 컬렉션에서 값을 꺼내 **생산(읽기)**만 하면 `List<? extends T>`를, 컬렉션에 `T` 값을 **소비(넣기/쓰기)**하면 `List<? super T>`를 사용합니다.',
      '`List<? extends Number>`에서는 원소를 최소 `Number` 타입으로 안전하게 읽을 수 있지만, 실제로는 `List<Double>`일 수도 있으므로 `null` 외 어떤 객체도 `.add()`할 수 없습니다.',
      '`List<? super Integer>`에는 `Integer`(및 하위 타입)를 안전하게 `.add()`할 수 있지만, 실제로는 `List<Object>`일 수도 있으므로 꺼낸(`get()`) 원소는 `Object` 타입으로만 받을 수 있습니다.',
      '**Type Erasure(타입 소거)**: 컴파일러가 제네릭 타입 검사를 마친 뒤 바이트코드에서는 비한정 `<T>`를 `Object`로(상한 경계 `<T extends Number>`는 `Number`로) 치환하고 필요한 캐스트를 삽입합니다. 이로 인해 런타임에는 `List<String>`과 `List<Integer>`의 클래스가 동일(`ArrayList.class`)합니다.',
    ],
    formulas: [],
    assumptions: [
      'Type Erasure 때문에 `new T()`, `new T[10]`, `if (obj instanceof List<String>)`, `catch (T e)`, 그리고 소거 결과가 같은 메서드 오버로딩(`f(List<String>)` vs `f(List<Integer>)`)은 컴파일 에러가 발생합니다.',
      '런타임에 구체 타입 정보가 필요할 때는 `Class<T> typeToken`을 매개변수로 함께 넘기는 **Type Token 패턴**(`type.cast(obj)`, `type.getDeclaredConstructor().newInstance()`)을 사용합니다.',
      '가변 인자(`T... args`)는 내부적으로 배열(`Object[]`)을 생성하므로 제네릭 타입과 함께 쓰면 **힙 오염(Heap Pollution)** 경고가 뜨며, 배열에 다른 타입을 넣지 않는 안전한 메서드에만 `@SafeVarargs`를 붙입니다.',
    ],
    examTraps: [
      {
        id: 'trap-jgen-invariance',
        title: 'List<Integer>를 List<Number> / List<Object>로 넘기는 함정',
        trap: '`Integer`가 `Number`의 자식 클래스이므로 `void print(List<Number> list)` 메서드에 `List<Integer>`를 전달할 수 있다고 생각합니다.',
        correction:
          '제네릭은 불공변이므로 `List<Integer>`는 `List<Number>`의 하위 타입이 아닙니다. 하위 타입 리스트를 읽기 전용으로 모두 받으려면 `List<? extends Number>`로 선언해야 합니다.',
      },
      {
        id: 'trap-jgen-extends-add',
        title: '? extends T 컬렉션에 add()를 호출하는 PECS 오용 함정',
        trap: '`List<? extends Number> list`라면 `Number` 하위 타입인 `Integer`를 `list.add(10)`으로 추가할 수 있다고 착각합니다.',
        correction:
          '`List<? extends Number>`는 컴파일 시점에 실제로 `List<Double>`일지 `List<BigDecimal>`일지 알 수 없으므로 타입 안전성을 지키기 위해 `null` 외 모든 원소 추가(`add`)가 **컴파일 에러**가 됩니다.',
      },
      {
        id: 'trap-jgen-super-get',
        title: '? super Integer 컬렉션에서 Integer 타입으로 꺼내려는 함정',
        trap: '`List<? super Integer> dst`에 `Integer`를 넣었으니 `Integer x = dst.get(0);`으로 꺼낼 수 있다고 생각합니다.',
        correction:
          '`List<? super Integer>`는 `List<Number>`나 `List<Object>`일 수 있으므로 원소를 꺼낼 때 보장되는 유일한 상위 타입은 `Object`뿐입니다(`Object x = dst.get(0);`).',
      },
      {
        id: 'trap-jgen-erasure-overload',
        title: 'Type Erasure로 인한 instanceof / new T() / 오버로딩 충돌 함정',
        trap: '서로 다른 제네릭 인자를 가진 `void process(List<String> a)`와 `void process(List<Integer> a)`를 같은 클래스에 오버로딩하거나, `if (x instanceof List<String>)`를 작성합니다.',
        correction:
          '타입 소거 후 두 메서드의 시그니처가 모두 `process(List)`로 동일해져 컴파일 에러가 발생합니다. 또한 런타임에는 제네릭 인자 정보가 지워지므로 `new T()`나 `instanceof List<String>`은 사용할 수 없고 `instanceof List<?>`만 허용됩니다.',
      },
    ],
    nuanceComparisons: [
      {
        id: 'nuance-jgen-array-vs-generic',
        leftLabel: '배열 (`T[]` · 공변 & 실체화)',
        rightLabel: '제네릭 (`List<T>` · 불공변 & 타입 소거)',
        difference:
          '배열은 런타임에도 자신의 원소 타입을 기억(Reified)하지만 공변성 때문에 컴파일 타임에 통과한 잘못된 삽입이 런타임 `ArrayStoreException`으로 터집니다. 제네릭은 타입 소거되지만 불공변성 덕분에 컴파일 타임에 오류를 모두 잡아냅니다.',
        whenToUse:
          '동일 타입의 가변 컬렉션이나 제네릭 API는 배열 대신 항상 `List<T>` 등 컬렉션 제네릭을 우선 사용합니다.',
      },
      {
        id: 'nuance-jgen-extends-vs-super',
        leftLabel: '`<? extends T>` (Producer · 읽기)',
        rightLabel: '`<? super T>` (Consumer · 쓰기)',
        difference:
          '`? extends T`는 상한 경계로 `T` 또는 하위 타입의 데이터를 안전하게 **꺼낼 때**(읽기 전용) 쓰고, `? super T`는 하한 경계로 `T` 값을 컬렉션이나 함수(`Predicate<? super T>`, `Comparator<? super T>`)에 **전달/저장할 때**(쓰기 전용) 사용합니다.',
        whenToUse:
          '`Collections.copy(List<? super T> dest, List<? extends T> src)`처럼 데이터를 꺼내는 쪽은 `extends`, 담는 쪽은 `super`를 적용합니다.',
      },
      {
        id: 'nuance-jgen-wildcard-vs-raw',
        leftLabel: '비한정 와일드카드 (`List<?>`)',
        rightLabel: '로 타입 (`List` · Raw Type)',
        difference:
          '로 타입 `List`는 제네릭 검사를 완전히 끄고 아무 타입이나 넣을 수 있어 런타임 `ClassCastException` 위험이 큽니다. `List<?>`는 알 수 없는 타입을 표현하되 `null` 외 어떤 원소도 넣지 못하도록 컴파일러가 막아 타입 안전합니다.',
        whenToUse:
          '원소 타입과 무관한 메서드(`size()`, `isEmpty()`)나 `instanceof` 검사에는 로 타입 대신 `List<?>`를 사용합니다.',
      },
    ],
  },
  java: {
    snippets: [
      {
        id: 'java-pec-copy-predicate',
        title: 'PECS 원칙(? extends / ? super) 기반 범용 필터 복사 유틸리티',
        library: 'java-17',
        description:
          'Producer(source)에는 `? extends T`, Consumer(filter Predicate & destination List)에는 `? super T`를 적용해 하위/상위 타입 조합을 유연하게 처리합니다.',
        code: `import java.util.ArrayList;
import java.util.List;
import java.util.function.Predicate;

public class PecsCopyDemo {
    // src는 T를 생산(extends), filter와 dst는 T를 소비(super)
    public static <T> int copyFiltered(
            List<? extends T> src,
            Predicate<? super T> filter,
            List<? super T> dst) {
        int count = 0;
        for (T item : src) {
            if (filter.test(item)) {
                dst.add(item);
                count++;
            }
        }
        return count;
    }

    public static void main(String[] args) {
        List<Integer> integers = List.of(10, 25, 40, 5);
        List<Number> numbers = new ArrayList<>();
        Predicate<Number> atLeast20 = n -> n.intValue() >= 20;

        // T=Integer일 때: List<Integer> extends Integer, Predicate<Number> super Integer, List<Number> super Integer
        int copied = copyFiltered(integers, atLeast20, numbers);
        System.out.println("copied=" + copied + ", numbers=" + numbers); // copied=2, numbers=[25, 40]
    }
}`,
        notes: [
          '만약 매개변수를 List<T>, Predicate<T>, List<T>로 고정했다면 List<Integer>와 List<Number>를 함께 넘길 수 없었을 것입니다.',
          '반환 타입에는 와일드카드(List<? extends T>)를 쓰지 않는 것이 좋습니다. 호출자가 매번 와일드카드를 떠안게 되기 때문입니다.',
        ],
      },
      {
        id: 'java-erasure-type-token',
        title: '배열 공변 예외 vs 제네릭 타입 소거 및 Class<T> Type Token',
        library: 'java-core',
        description:
          '배열과 제네릭의 런타임 동작 차이와 Type Erasure 환경에서 Class<T> 타입 토큰으로 객체를 안전하게 캐스팅·생성하는 방법입니다.',
        code: `import java.util.ArrayList;
import java.util.List;

public class TypeErasureDemo {
    // 타입 토큰(Class<T>)을 전달해 Type Erasure 한계 우회
    public static <T> T safeCast(Object raw, Class<T> typeToken) {
        return typeToken.cast(raw);
    }

    public static void main(String[] args) {
        List<String> strList = new ArrayList<>();
        List<Integer> intList = new ArrayList<>();
        // 런타임에는 타입 인자가 소거되어 동일 클래스
        System.out.println("same runtime class = " + (strList.getClass() == intList.getClass())); // true

        // 배열 공변성 위험 예시: 컴파일은 되지만 런타임 ArrayStoreException
        Object[] arr = new String[2];
        try {
            arr[0] = 123; // ArrayStoreException
        } catch (ArrayStoreException e) {
            System.out.println("Caught ArrayStoreException!");
        }

        String casted = safeCast("hello", String.class);
        System.out.println("casted = " + casted);
    }
}`,
        notes: [
          'strList.getClass() == intList.getClass()는 true(모두 ArrayList.class)이므로 instanceof List<String> 같은 검사는 불가능합니다.',
          'List<?>처럼 비한정 와일드카드 타입에 대해서는 obj instanceof List<?> 검사가 허용됩니다.',
        ],
      },
    ],
    resultTables: [
      {
        id: 'java-wildcard-access-table',
        title: '제네릭 와일드카드 유형별 읽기(Read) / 쓰기(Write) 가능성 요약표',
        sourceLibrary: 'java-17',
        description:
          '`Integer extends Number` 계층에서 매개변수 타입 선언에 따른 컴파일 허용 여부를 정리한 표입니다.',
        columns: ['매개변수 선언', '전달 가능한 인자 예시', '원소 읽기(`get`) 타입', '원소 쓰기(`add`) 허용 여부', 'PECS 역할'],
        rows: [
          ['List<Number>', 'List<Number>만 가능', 'Number', 'Number 및 하위 타입 허용', '읽기·쓰기 겸용(불공변)'],
          ['List<? extends Number>', 'List<Number>, List<Integer>, List<Double>', 'Number (상한 경계)', 'null만 허용 (나머지 컴파일 에러)', 'Producer (읽기 전용)'],
          ['List<? super Integer>', 'List<Integer>, List<Number>, List<Object>', 'Object만 보장', 'Integer 및 하위 타입 허용', 'Consumer (쓰기 전용)'],
          ['List<?>', '모든 List<...> 허용', 'Object', 'null만 허용 (타입 안전 보장)', '타입 무관 유틸리티'],
        ],
        interpretationPoints: [
          '읽기(Producer)와 쓰기(Consumer)를 **동시에** 해야 하는 컬렉션이라면 와일드카드 없이 정확한 타입 매개변수 `List<T>`를 써야 합니다.',
          '`? extends T`는 꺼내는 타입이 `T`로 보장되지만 넣을 수 없고, `? super T`는 `T`를 넣을 수 있지만 꺼내는 타입이 `Object`로만 보장됩니다.',
        ],
      },
      {
        id: 'java-erasure-comparison-table',
        title: 'Type Erasure 전후 바이트코드 변환 및 컴파일 제약 결과표',
        sourceLibrary: 'java-core',
        description:
          '소스 코드의 제네릭 선언이 컴파일 후 어떻게 소거되는지와 흔한 컴파일 오류 원인을 정리한 표입니다.',
        columns: ['구문 / 패턴', '컴파일·소거 결과', '허용 여부', '대안 패턴'],
        rows: [
          ['class Box<T> { T val; }', 'class Box { Object val; }', '허용', '비한정 타입 파라미터는 Object로 소거'],
          ['<T extends Number> T max(...)', 'Number max(...)', '허용', '상한 경계 첫 번째 타입으로 소거'],
          ['new T() / new T[5]', '타입 크기·생성자 미상', '컴파일 에러', 'Supplier<T> 또는 Class<T> 타입 토큰 전달'],
          ['f(List<String>) & f(List<Integer>)', '동일 소거 f(List)', '컴파일 에러', '메서드명 분리 또는 별도 래퍼 클래스'],
        ],
        interpretationPoints: [
          'Type Erasure는 Java 5 이전 레거시 코드와의 이진 호환성을 위해 도입되었으며, 컴파일 시점에 검증을 끝낸 뒤 안전한 지점에 캐스트를 자동 삽입합니다.',
          '제네릭 배열 `new T[]` 대신 `List<T>` 컬렉션을 사용하거나, `ArrayList` 내부처럼 `Object[]`를 캡슐화해 사용하는 것이 표준입니다.',
        ],
      },
    ],
  },
  practiceMissions: [
    {
      id: 'mission-java-generics-pecs',
      title: 'PECS(? extends / ? super) 기반 범용 필터 복사·합산 유틸리티 작성',
      difficulty: 'intermediate',
      description:
        '현재 불공변(`List<T>`)으로 선언되어 `List<Integer>`를 `List<Number>`로 복사하거나 `Predicate<Number>`를 전달할 수 없는 `copyFiltered`와 `sumNumbers`를 **PECS 원칙**(`? extends`, `? super`)을 적용해 수정하세요.',
      starterCode: `import java.util.ArrayList;
import java.util.List;
import java.util.function.Predicate;

public class Main {
    // TODO 1: PECS 원칙에 맞게 source(? extends), filter(? super), destination(? super) 와일드카드를 적용하세요.
    public static <T> int copyFiltered(
            List<T> source,
            Predicate<T> filter,
            List<T> destination) {
        int copied = 0;
        for (T item : source) {
            if (filter.test(item)) {
                destination.add(item);
                copied++;
            }
        }
        return copied;
    }

    // TODO 2: List<Integer>, List<Double> 등 모든 Number 하위 리스트를 합산할 수 있도록 수정하세요.
    public static double sumNumbers(List<Number> numbers) {
        double sum = 0.0;
        for (Number n : numbers) {
            sum += n.doubleValue();
        }
        return sum;
    }

    public static void main(String[] args) {
        List<Integer> ints = List.of(10, 25, 40, 5);
        List<Number> target = new ArrayList<>();
        Predicate<Number> atLeast20 = n -> n.intValue() >= 20;

        // 아래 호출이 컴파일 에러 없이 동작해야 합니다.
        // int count = copyFiltered(ints, atLeast20, target);
        // System.out.println("copied=" + count);
        // System.out.println("target=" + target);
        // System.out.println("sum=" + sumNumbers(ints));
    }
}`,
      testCases: [
        {
          id: 'tc-u5-pecs-copy',
          name: 'List<Integer> -> List<Number> & Predicate<Number> 호환 복사',
          input: 'copyFiltered(List.of(10, 25, 40, 5), Predicate<Number>, List<Number>)',
          expectedOutput: 'copied=2, target=[25, 40]',
          scenario: '상하위 타입이 섞여도 PECS 와일드카드 적용 시 컴파일 및 필터 복사가 정상 동작해야 합니다.',
        },
        {
          id: 'tc-u5-pecs-sum',
          name: 'List<? extends Number> 합산',
          input: 'sumNumbers(List.of(10, 25, 40, 5))',
          expectedOutput: 'sum=80.0',
          scenario: 'List<Integer>나 List<Double>을 모두 sumNumbers에 전달해 합계를 구할 수 있어야 합니다.',
        },
      ],
      validationRules: [
        {
          id: 'rule-u5-source-extends',
          label: 'source 매개변수에 List<? extends T> 적용',
          pattern: 'List\\s*<\\s*\\?\\s+extends\\s+T\\s*>',
          feedback: '`source`는 데이터를 읽어 오는 Producer이므로 `List<? extends T>`로 선언하세요.',
        },
        {
          id: 'rule-u5-filter-super',
          label: 'filter 매개변수에 Predicate<? super T> 적용',
          pattern: 'Predicate\\s*<\\s*\\?\\s+super\\s+T\\s*>',
          feedback: '`filter`는 `T`를 받아 검사하는 Consumer이므로 `Predicate<? super T>`로 선언하세요.',
        },
        {
          id: 'rule-u5-dest-super',
          label: 'destination 매개변수에 List<? super T> 적용',
          pattern: 'List\\s*<\\s*\\?\\s+super\\s+T\\s*>',
          feedback: '`destination`은 값을 담아 넣는 Consumer이므로 `List<? super T>`로 선언하세요.',
        },
        {
          id: 'rule-u5-sum-extends-number',
          label: 'sumNumbers에 List<? extends Number> 적용 및 main 호출 활성화',
          pattern: 'sumNumbers\\s*\\(\\s*List\\s*<\\s*\\?\\s+extends\\s+Number\\s*>[\\s\\S]*?copyFiltered\\s*\\(\\s*ints',
          feedback: '`sumNumbers(List<? extends Number> numbers)`로 수정하고 `main` 안의 주석을 해제하세요.',
        },
      ],
      solutionCode: `import java.util.ArrayList;
import java.util.List;
import java.util.function.Predicate;

public class Main {
    public static <T> int copyFiltered(
            List<? extends T> source,
            Predicate<? super T> filter,
            List<? super T> destination) {
        int copied = 0;
        for (T item : source) {
            if (filter.test(item)) {
                destination.add(item);
                copied++;
            }
        }
        return copied;
    }

    public static double sumNumbers(List<? extends Number> numbers) {
        double sum = 0.0;
        for (Number n : numbers) {
            sum += n.doubleValue();
        }
        return sum;
    }

    public static void main(String[] args) {
        List<Integer> ints = List.of(10, 25, 40, 5);
        List<Number> target = new ArrayList<>();
        Predicate<Number> atLeast20 = n -> n.intValue() >= 20;

        int count = copyFiltered(ints, atLeast20, target);
        System.out.println("copied=" + count);
        System.out.println("target=" + target);
        System.out.println("sum=" + sumNumbers(ints));
    }
}`,
      solutionExplanation:
        '`source`와 `numbers`는 원소를 꺼내 읽는 Producer이므로 `? extends T`/`? extends Number`를 적용했고, `filter`와 `destination`은 `T` 값을 전달받아 소비하는 Consumer이므로 `? super T`를 적용했습니다. 이를 통해 `List<Integer>`, `Predicate<Number>`, `List<Number>` 조합이 컴파일 타임 타입 안전성을 유지한 채 매끄럽게 동작합니다.',
    },
  ],
};
