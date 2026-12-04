import type { QuizQuestion } from '@/types/content';

export const javaGenericsQuizzes: QuizQuestion[] = [
  {
    id: 'q-jgen-01',
    topicId: 'java-generics-erasure',
    subject: 'java',
    type: 'theory',
    difficulty: 'basic',
    question:
      'Java에서 배열(`T[]`)과 제네릭(`List<T>`)의 변성(Variance) 및 타입 안전성 차이에 대한 설명으로 옳은 것은?',
    options: [
      '제네릭은 공변(Covariant)이므로 `List<Integer>`는 `List<Number>`의 하위 타입이다.',
      '배열은 불공변(Invariant)이므로 `Integer[]`를 `Number[]` 타입 변수에 대입하면 컴파일 에러가 발생한다.',
      '배열은 공변(Covariant)이라 `Object[] arr = new String[2]`는 컴파일되지만 잘못된 원소를 넣으면 런타임 `ArrayStoreException`이 발생하고, 제네릭은 불공변이라 컴파일 타임에 이를 차단한다.',
      '배열과 제네릭 모두 런타임까지 원소 타입 정보(`String` 등)를 그대로 유지한다(Reified).',
      '`List<Number>`에는 `Integer` 인스턴스를 `.add()`로 넣을 수 없다.',
    ],
    correctIndex: 2,
    explanation:
      '`Integer`는 `Number`의 하위 타입이지만 `List<Integer>`는 `List<Number>`의 하위 타입이 아닙니다(불공변). 반면 배열 `Integer[]`는 `Number[]`에 대입할 수 있는 공변성을 가져 `Double` 삽입 같은 오류를 런타임 `ArrayStoreException`에 가서야 잡아냅니다.',
    optionExplanations: [
      '오답: 제네릭은 불공변(Invariant)이므로 `List<Integer>`를 `List<Number>` 변수에 대입하면 컴파일 에러가 납니다.',
      '오답: 배열은 공변(Covariant)이므로 `Number[] nums = new Integer[3];`가 문법적으로 컴파일됩니다.',
      '정답: 공변+실체화 배열의 런타임 실패 위험과 불공변+타입 소거 제네릭의 컴파일 타임 안전성을 정확히 대조하고 있습니다.',
      '오답: 배열만 실체화(Reified)되어 런타임에 원소 타입을 알고, 제네릭은 타입 소거(Type Erasure)로 인해 런타임에 타입 인자 정보를 잃습니다.',
      '오답: `List<Number>` 자체에는 `Number`의 하위 타입인 `Integer`, `Double` 인스턴스를 정상적으로 `.add()`할 수 있습니다.',
    ],
  },
  {
    id: 'q-jgen-02',
    topicId: 'java-generics-erasure',
    subject: 'java',
    type: 'theory',
    difficulty: 'intermediate',
    question:
      'PECS 원칙에서 Producer 역할인 `List<? extends Number> list`를 사용할 때 허용되는 연산과 금지되는 연산으로 옳은 것은?',
    options: [
      '`Number n = list.get(0);`으로 읽는 것도 불가하고 `list.add(10);`으로 쓰는 것도 불가하다.',
      '`Number n = list.get(0);`으로 `Number` 타입으로 안전하게 읽을 수는 있지만, `null` 외 어떤 `Number` 인스턴스도 `list.add(...)`로 추가할 수 없다.',
      '`list.add(Integer.valueOf(10));`과 `list.add(Double.valueOf(1.5));` 모두 추가할 수 있다.',
      '원소를 꺼낼 때 반드시 `Object`로만 받을 수 있고 `Number`로는 받을 수 없다.',
      '`List<? extends Number>` 매개변수에는 오직 `List<Number>`만 전달할 수 있고 `List<Integer>`는 전달할 수 없다.',
    ],
    correctIndex: 1,
    explanation:
      '`List<? extends Number>`는 `Number` 또는 그 하위 타입 중 어떤 리스트(`List<Double>`, `List<Integer>` 등)가 올지 알 수 없으므로, 꺼낸 값이 최소한 `Number`임은 100% 보장되지만 특정 하위 타입을 안전하게 삽입(`add`)하는 것은 컴파일러가 막습니다(`null`만 예외).',
    optionExplanations: [
      '오답: 상한 경계가 `Number`이므로 모든 원소는 `Number`로 안전하게 읽을 수 있습니다.',
      '정답: `? extends Number`는 읽기(Producer) 전용으로 `Number`로 읽기는 가능하지만 실제 구체 타입 불확실성 때문에 `null` 외 `add()`는 컴파일 에러가 됩니다.',
      '오답: 만약 실제 객체가 `List<Double>`이라면 `Integer` 추가 시 타입 안전성이 깨지므로 `add(Integer)`는 컴파일 에러입니다.',
      '오답: `Object`로만 읽히는 것은 하한 경계 와일드카드 `? super T`의 특성입니다.',
      '오답: `? extends Number` 덕분에 `List<Number>`, `List<Integer>`, `List<Double>` 등을 모두 전달받을 수 있습니다.',
    ],
  },
  {
    id: 'q-jgen-03',
    topicId: 'java-generics-erasure',
    subject: 'java',
    type: 'theory',
    difficulty: 'intermediate',
    question:
      'PECS 원칙에서 Consumer 역할인 `List<? super Integer> list`의 동작 규칙으로 옳은 것은?',
    options: [
      '`list.add(10)`처럼 `Integer` 추가는 가능하지만, `list.get(0)`으로 꺼낼 때 보장되는 반환 타입은 `Object`뿐이다.',
      '`list.get(0)`은 항상 `Integer` 타입으로 반환되므로 형변환 없이 `Integer x = list.get(0);`이 가능하다.',
      '`list.add(Number.class)`나 `new Object()`도 아무 제약 없이 `list.add()`할 수 있다.',
      '`List<? super Integer>`에는 `List<Integer>`와 `List<Double>`만 전달 가능하다.',
      '`null`조차도 `list.add(null)`로 추가할 수 없다.',
    ],
    correctIndex: 0,
    explanation:
      '`List<? super Integer>`는 `List<Integer>`, `List<Number>`, `List<Object>`를 받을 수 있으므로 어떤 경우에도 `Integer` 인스턴스는 안전하게 `.add()`할 수 있습니다. 반면 꺼낼 때는 실제 리스트가 `List<Object>`일 수 있으므로 `Object` 타입으로만 안전하게 읽힙니다.',
    optionExplanations: [
      '정답: 하한 경계 `? super Integer`에서는 `Integer`(및 하위) 쓰기는 안전하지만 읽을 때는 최상위 `Object`로만 보장됩니다.',
      '오답: `List<Object>`가 전달되었을 수 있으므로 `Integer x = list.get(0);`은 컴파일 에러가 발생합니다.',
      '오답: `List<Integer>`가 넘어올 수 있으므로 `Integer`의 상위 타입인 `Object`나 `Number` 객체 자체는 `add`할 수 없습니다.',
      '오답: `Double`은 `Integer`의 상위 타입이 아니므로 `List<Double>`은 전달 불가하며 `List<Integer>`, `List<Number>`, `List<Object>`가 전달 가능합니다.',
      '오답: 모든 참조 타입 컬렉션과 마찬가지로 `null`은 추가 가능합니다.',
    ],
  },
  {
    id: 'q-jgen-04',
    topicId: 'java-generics-erasure',
    subject: 'java',
    type: 'theory',
    difficulty: 'basic',
    question:
      'Java 표준 라이브러리 `Collections.copy(dest, src)`처럼 `src`에서 꺼내 `dest`에 담는 메서드의 PECS 시그니처로 가장 적절한 것은?',
    options: [
      '`public static <T> void copy(List<T> dest, List<T> src)`',
      '`public static <T> void copy(List<? extends T> dest, List<? super T> src)`',
      '`public static <T> void copy(List<? super T> dest, List<? extends T> src)`',
      '`public static void copy(List<?> dest, List<?> src)`',
      '`public static <T> void copy(List<? extends T> dest, List<? extends T> src)`',
    ],
    correctIndex: 2,
    explanation:
      'Producer-Extends, Consumer-Super(PECS) 원칙에 따라 원소를 꺼내 제공하는 `src`에는 `List<? extends T>`를, 원소를 받아 저장하는 `dest`에는 `List<? super T>`를 선언해야 `List<Integer>`를 `List<Number>`로 복사하는 등 유연한 타입 호환이 가능합니다.',
    optionExplanations: [
      '오답: 불공변 `List<T>`만 사용하면 `src`와 `dest`의 타입 인자가 정확히 같을 때만 호출할 수 있어 `List<Integer>` -> `List<Number>` 복사가 불가능합니다.',
      '오답: Producer와 Consumer 위치가 정반대로 바뀌어 `dest.add(item)`도 컴파일되지 않고 `src`에서 `T`로 읽을 수도 없습니다.',
      '정답: 소비 대상(`dest`)에 `? super T`, 생산 원천(`src`)에 `? extends T`를 적용한 표준 PECS 시그니처입니다.',
      '오답: `List<?>`에는 `null` 외 원소를 `add()`할 수 없으므로 복사를 구현할 수 없습니다.',
      '오답: `dest`가 `? extends T`이면 `dest.add(...)` 호출이 컴파일 에러가 됩니다.',
    ],
  },
  {
    id: 'q-jgen-05',
    topicId: 'java-generics-erasure',
    subject: 'java',
    type: 'theory',
    difficulty: 'intermediate',
    question:
      'Java **Type Erasure(타입 소거)**의 결과로 컴파일 타임 또는 런타임에 나타나는 현상으로 **옳지 않은 것**은?',
    options: [
      '바이트코드 수준에서 비한정 `<T>`는 `Object`로, `<T extends Number>`는 `Number`로 치환된다.',
      '런타임에 `new ArrayList<String>().getClass() == new ArrayList<Integer>().getClass()`는 `true`이다.',
      '같은 클래스 안에 `void handle(List<String> a)`와 `void handle(List<Integer> a)` 두 메서드를 오버로딩하면 소거 후 시그니처 충돌로 컴파일 에러가 발생한다.',
      '메서드 본문 안에서 `if (obj instanceof List<String>)` 또는 `T obj = new T();`를 작성하면 정상 컴파일된다.',
      '런타임 타입 검증이나 인스턴스 생성이 필요하면 `Class<T> typeToken`을 함께 전달해 해결할 수 있다.',
    ],
    correctIndex: 3,
    explanation:
      'Type Erasure로 인해 컴파일 후에는 타입 인자 `T`와 `<String>` 정보가 지워지므로, 런타임에 구체 타입을 알아야 하는 `new T()`, `new T[]`, `instanceof List<String>` 구문은 컴파일 단계에서 금지됩니다.',
    optionExplanations: [
      '오답(옳은 설명): 비한정 타입 변수는 `Object`로, 상한 경계 타입 변수는 첫 번째 경계(`Number`)로 소거됩니다.',
      '오답(옳은 설명): 둘 다 런타임 클래스는 동일한 `ArrayList.class`이므로 `==` 결과는 `true`입니다.',
      '오답(옳은 설명): 타입 소거 후 두 메서드 모두 `handle(List)` 시그니처를 가지므로 중복 정의 컴파일 에러가 발생합니다.',
      '정답(옳지 않은 설명): `instanceof List<String>`과 `new T()` 모두 Type Erasure 때문에 컴파일 에러가 발생합니다(`instanceof List<?>` 또는 `Class<T>` 토큰 사용 필요).',
      '오답(옳은 설명): `Class<T>`를 넘기면 `typeToken.cast(obj)`나 리플렉션 생성자 호출을 안전하게 구현할 수 있습니다.',
    ],
  },
  {
    id: 'q-jgen-06',
    topicId: 'java-generics-erasure',
    subject: 'java',
    type: 'theory',
    difficulty: 'basic',
    question:
      '비한정 와일드카드 `List<?>`와 로 타입(Raw Type) `List`를 비교한 설명으로 옳은 것은?',
    options: [
      '`List<?>`에는 아무 타입의 원소나 자유롭게 `.add("hello")`할 수 있다.',
      '로 타입 `List`는 컴파일 타임에 타입 안전성을 완벽히 검사하므로 제네릭이 없을 때도 안전하다.',
      '`List<?>`는 `null` 외 어떤 원소도 `.add()`하지 못하게 막아 타입 안전성을 지키지만, 로 타입 `List`는 아무 객체나 삽입할 수 있어 나중에 `ClassCastException`을 유발할 수 있다.',
      '`List<String>`은 로 타입 `List`에 대입할 수 없다.',
      '제네릭 클래스 리터럴은 `List<?>.class` 형태로 쓸 수 있고 `List.class`는 쓸 수 없다.',
    ],
    correctIndex: 2,
    explanation:
      '로 타입 `List`는 Java 5 이전 하위 호환성 때문에만 존재하며 타입 검사를 꺼버립니다. 반면 `List<?>`는 알 수 없는 타입의 리스트임을 표현하되 변조(`add`)를 컴파일 타임에 차단해 기존 컬렉션 오염을 막아 줍니다.',
    optionExplanations: [
      '오답: `List<?>`는 실제 원소 타입을 모르므로 `null` 외 모든 `.add()` 호출이 컴파일 에러입니다.',
      '오답: 로 타입은 제네릭 타입 검사를 비활성화하므로 컴파일러가 잘못된 원소 삽입을 막아주지 못합니다.',
      '정답: 비한정 와일드카드 `List<?>`는 원소 삽입을 차단해 타입 안전성을 보존하고, 로 타입은 런타임 `ClassCastException` 위험을 안고 있습니다.',
      '오답: 하위 호환성을 위해 `List raw = strList;` 대입은 비검사(Unchecked) 경고만 내고 허용됩니다.',
      '오답: 정반대입니다. 클래스 리터럴에는 제네릭 인자나 와일드카드를 쓸 수 없어 `List.class`만 허용됩니다.',
    ],
  },
  {
    id: 'q-jgen-07',
    topicId: 'java-generics-erasure',
    subject: 'java',
    type: 'output-interpretation',
    difficulty: 'intermediate',
    question:
      '다음 Java 코드에서 컴파일 에러가 발생하는 줄과 런타임 예외가 발생하는 줄을 바르게 묶은 것은?',
    codeSnippet: `// [A]
Object[] arr = new String[2];
arr[0] = 100;

// [B]
List<Integer> ints = List.of(1, 2);
List<? extends Number> readOnly = ints;
Number first = readOnly.get(0);

// [C]
readOnly.add(3);`,
    options: [
      '[A]는 컴파일 에러, [B]와 [C]는 정상 실행된다.',
      '[A]는 컴파일 성공 후 런타임 `ArrayStoreException`, [B]는 정상 실행, [C]는 컴파일 에러가 발생한다.',
      '[A], [B], [C] 모두 정상 컴파일 및 실행된다.',
      '[A]와 [B] 모두 컴파일 에러가 발생한다.',
      '[B]는 `Number`로 읽을 수 없어 컴파일 에러, [C]는 정상 컴파일된다.',
    ],
    correctIndex: 1,
    explanation:
      '[A] 배열은 공변이므로 `Object[] arr = new String[2]`는 컴파일되지만 런타임에 `Integer` `100` 저장 시 `ArrayStoreException`이 발생합니다. [B] `List<? extends Number>`에 `List<Integer>`를 대입하고 `Number`로 읽는 것은 PECS Producer 규칙에 부합합니다. [C] `? extends Number` 리스트에 `3`을 `.add()`하면 컴파일 에러가 발생합니다.',
    optionExplanations: [
      '오답: 배열 공변성 때문에 [A]는 컴파일이 통과되며 [C]가 와일드카드 쓰기 제약으로 컴파일 에러가 납니다.',
      '정답: 공변 배열의 런타임 `ArrayStoreException`([A]), `? extends` 정상 읽기([B]), `? extends` 쓰기 컴파일 에러([C])를 정확히 구분했습니다.',
      '오답: [A]는 런타임 예외, [C]는 컴파일 에러가 발생합니다.',
      '오답: [A]는 배열 공변성으로 컴파일되며, [B]는 PECS Producer 읽기의 정석 패턴입니다.',
      '오답: `? extends Number`는 상한이 `Number`이므로 `Number`로 읽기가 가능하고 쓰기가 불가능합니다.',
    ],
  },
  {
    id: 'q-jgen-08',
    topicId: 'java-generics-erasure',
    subject: 'java',
    type: 'output-interpretation',
    difficulty: 'basic',
    question:
      '다음 제네릭 와일드카드 읽기/쓰기 요약표를 보고 옳지 않은 해석을 고르세요.',
    resultTable: {
      id: 'q-jgen-wildcard-trace-table',
      title: '와일드카드별 읽기·쓰기 가능성 요약표',
      sourceLibrary: 'java-17',
      columns: ['매개변수 선언', '전달 가능한 인자', 'get(0) 타입', 'add() 허용 여부'],
      rows: [
        ['List<Number>', 'List<Number>만', 'Number', 'Number 및 하위 허용'],
        ['List<? extends Number>', 'List<Number/Integer/Double>', 'Number', 'null만 허용 (컴파일 에러)'],
        ['List<? super Integer>', 'List<Integer/Number/Object>', 'Object', 'Integer 및 하위 허용'],
        ['List<?>', '모든 List<...>', 'Object', 'null만 허용 (컴파일 에러)'],
      ],
      interpretationPoints: [
        '데이터를 꺼내는 Producer는 extends, 담는 Consumer는 super, 둘 다 필요하면 무와일드카드 T를 씁니다.',
      ],
    },
    options: [
      '두 번째 행(`List<? extends Number>`)은 리스트에서 숫자를 읽어 합산(`sumNumbers`)하는 메서드 매개변수에 적합하다.',
      '세 번째 행(`List<? super Integer>`)을 사용하면 `List<Number>`와 `List<Object>`에도 `Integer` 원소를 안전하게 추가할 수 있다.',
      '첫 번째 행(`List<Number>`)은 읽기와 쓰기 모두 가능하지만 불공변 때문에 `List<Integer>`를 인자로 넘길 수 없다.',
      '네 번째 행(`List<?>`)은 `size()`나 `isEmpty()`처럼 원소 타입에 의존하지 않는 로직에 타입 안전하게 활용할 수 있다.',
      '세 번째 행(`List<? super Integer>`)에서는 `get(0)`의 반환 타입이 `Number`로 보장되므로 형변환 없이 `Number` 변수에 대입할 수 있다.',
    ],
    correctIndex: 4,
    explanation:
      '표의 세 번째 행처럼 `List<? super Integer>`에는 `List<Object>`가 전달될 수도 있으므로 `get(0)`의 보장 반환 타입은 `Number`가 아니라 최상위 `Object`뿐입니다.',
    optionExplanations: [
      '오답(옳은 설명): 숫자 목록을 읽기만 하는 메서드는 `List<? extends Number>`가 가장 유연합니다.',
      '오답(옳은 설명): `Number`와 `Object` 모두 `Integer`의 상위 타입이므로 `List<? super Integer>`로 받아 `Integer`를 추가할 수 있습니다.',
      '오답(옳은 설명): `List<Number>`는 불공변이므로 정확히 `List<Number>`만 전달할 수 있습니다.',
      '오답(옳은 설명): `List<?>`는 원소를 넣지 못하게 막으면서 모든 제네릭 리스트를 받을 수 있는 타입 안전 와일드카드입니다.',
      '정답(옳지 않은 설명): `List<Object>`도 인자로 들어올 수 있으므로 `get(0)` 반환 타입은 `Object`만 보장됩니다.',
    ],
  },
];
