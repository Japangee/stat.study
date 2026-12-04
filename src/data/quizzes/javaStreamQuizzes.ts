import type { QuizQuestion } from '@/types/content';

export const javaStreamQuizzes: QuizQuestion[] = [
  {
    id: 'q-jstr-01',
    topicId: 'java-lambda-stream',
    subject: 'java',
    type: 'theory',
    difficulty: 'basic',
    question:
      'Java의 함수형 인터페이스와 람다식의 외부 지역 변수 캡처(`effectively final`) 규칙에 대한 설명으로 옳은 것은?',
    options: [
      '함수형 인터페이스는 `static` 메서드와 `default` 메서드를 포함해 총 메서드가 1개만 있어야 한다.',
      '람다 내부에서는 외부 메서드에 선언된 지역 변수를 자유롭게 `sum += x;` 형태로 수정할 수 있다.',
      '함수형 인터페이스는 추상 메서드가 단 1개인 인터페이스이며, 람다가 외부 지역 변수를 캡처할 때는 그 변수가 `final`이거나 재할당되지 않는 **effectively final**이어야 한다.',
      '`Supplier<T>`는 `T` 인자를 받아 `boolean`을 반환하는 조건 검사 인터페이스이고, `Predicate<T>`는 인자 없이 `T`를 공급한다.',
      '인스턴스 필드나 배열 요소(`int[] sum = {0}`)도 람다 내부에서 값을 절대 바꿀 수 없다.',
    ],
    correctIndex: 2,
    explanation:
      '함수형 인터페이스는 `default`/`static` 메서드가 여러 개 있더라도 추상 메서드가 1개뿐이면 성립합니다. 람다는 Stack의 지역 변수를 값 복사해 캡처하므로 동시성·수명 불일치를 막기 위해 외부 지역 변수가 `effectively final`이어야만 참조를 허용합니다.',
    optionExplanations: [
      '오답: `default`나 `static` 메서드는 여러 개 존재할 수 있으며 오직 구현되지 않은 추상 메서드(SAM)가 1개여야 합니다.',
      '오답: 지역 변수 `sum`을 람다 안에서 변경하면 `effectively final` 규칙 위반으로 컴파일 에러가 발생합니다.',
      '정답: 단일 추상 메서드(SAM) 조건과 Stack 지역 변수 캡처의 `effectively final` 제약을 정확히 설명합니다.',
      '오답: 역할이 뒤바뀌었습니다. `Predicate<T>`가 `boolean` 반환 조건 검사이고 `Supplier<T>`가 인자 없이 `T`를 지연 공급합니다.',
      '오답: Heap에 있는 인스턴스 필드나 `int[] sum = {0}`의 배열 내부 요소 변경은 참조 변수 `sum` 자체를 재할당하지 않으므로 컴파일됩니다(단 멀티스레드 동기화는 별도 필요).',
    ],
  },
  {
    id: 'q-jstr-02',
    topicId: 'java-lambda-stream',
    subject: 'java',
    type: 'theory',
    difficulty: 'intermediate',
    question:
      'Java Stream API의 지연 연산(Lazy Evaluation)과 스트림 수명 주기에 대한 설명으로 옳은 것은?',
    options: [
      '`filter()`, `map()` 같은 중간 연산은 최종 연산 호출 여부와 무관하게 선언 즉시 전체 컬렉션을 순회해 실행된다.',
      '한 번 `count()`로 소비한 `Stream<String>` 변수에 이어서 `.toList()`를 한 번 더 호출해도 안전하게 재사용할 수 있다.',
      '중간 연산은 최종 연산이 호출될 때 비로소 지연 실행되며, `findFirst()`/`limit()` 같은 단축(Short-circuit) 연산과 만나면 조건을 만족하는 순간 남은 요소를 처리하지 않고 종료한다.',
      '`sorted()`는 단축 연산이므로 앞선 1개 요소만 정렬하고 즉시 다음 단계로 넘긴다.',
      'Stream 파이프라인을 실행하면 원본 컬렉션(`List`)의 요소들도 함께 정렬되거나 삭제된다.',
    ],
    correctIndex: 2,
    explanation:
      'Stream의 중간 연산은 게으르게(Lazy) 파이프라인 조립만 수행하다가 최종 연산(`collect`, `toList`, `findFirst` 등)이 호출될 때 요소 단위로 수직 실행되며 단축 연산 시 즉시 종료됩니다. Stream은 1회용이고 원본 데이터를 변경하지 않습니다.',
    optionExplanations: [
      '오답: 최종 연산이 없으면 `filter`/`map` 내부 람다 자체가 전혀 실행되지 않습니다.',
      '오답: 이미 닫힌 Stream을 재사용하면 `IllegalStateException: stream has already been operated upon or closed`가 발생합니다.',
      '정답: 지연 평가와 단축 종료(Short-circuit) 원리를 정확히 설명하고 있습니다.',
      '오답: `sorted()`는 모든 요소를 수집해야 전체 순서를 정할 수 있는 상태 저장(Stateful) 중간 연산입니다.',
      '오답: Stream은 원본 데이터 소스를 변경(Mutate)하지 않고 새로운 결과를 생성합니다.',
    ],
  },
  {
    id: 'q-jstr-03',
    topicId: 'java-lambda-stream',
    subject: 'java',
    type: 'theory',
    difficulty: 'intermediate',
    question:
      '`Optional.orElse(defaultExpr)`와 `Optional.orElseGet(supplier)`의 차이 및 `Optional` 올바른 사용법으로 옳은 것은?',
    options: [
      '`orElse(createUser())`는 `Optional`에 값이 이미 들어 있으면 `createUser()` 메서드를 호출하지 않는다.',
      '`orElse(expr)`는 `Optional` 값 유무와 상관없이 `expr`를 즉시(Eager) 평가하지만, `orElseGet(supplier)`는 값이 비어 있을 때만 `supplier`를 지연(Lazy) 호출한다.',
      '빈 컬렉션 결과를 반환할 때는 `List.of()` 대신 반드시 `Optional<List<T>>`로 한 번 더 감싸서 반환해야 한다.',
      'DTO 클래스의 모든 선택적 필드와 메서드 매개변수 타입으로 `Optional<String>`을 선언하는 것이 Java 공식 권장 패턴이다.',
      '`Optional`에서 값을 꺼낼 때는 `isPresent()` 검사 없이 곧바로 `.get()`을 호출하는 것이 가장 권장된다.',
    ],
    correctIndex: 1,
    explanation:
      '`orElse()`는 일반 메서드 인자 평가 규칙에 따라 값이 존재해도 인자 식을 먼저 실행합니다. 따라서 생성·조회 비용이나 부수효과가 있는 폴백은 반드시 `orElseGet()`을 사용해야 합니다. 또한 `Optional`은 반환 타입 전용이며 컬렉션은 빈 컬렉션 반환이 원칙입니다.',
    optionExplanations: [
      '오답: 값이 존재해도 자바 메서드 호출 전에 인자 `createUser()`가 먼저 실행됩니다.',
      '정답: `orElse`의 Eager 평가 특성과 `orElseGet`의 Lazy 평가 차이를 정확히 구분했습니다.',
      '오답: 빈 `List`는 `List.of()` 같은 빈 컬렉션 자체로 "없음"을 표현할 수 있으므로 `Optional<List<T>>` 이중 포장은 안티패턴입니다.',
      '오답: `Optional`은 `Serializable`을 구현하지 않으므로 필드나 메서드 매개변수로 쓰지 않고 반환 타입으로만 사용하는 것이 권장됩니다.',
      '오답: 검사 없는 `.get()`은 `NoSuchElementException` 위험이 크므로 `orElse`, `orElseGet`, `orElseThrow`, `map`/`flatMap` 등을 우선 사용합니다.',
    ],
  },
  {
    id: 'q-jstr-04',
    topicId: 'java-lambda-stream',
    subject: 'java',
    type: 'theory',
    difficulty: 'basic',
    question:
      'Stream의 `map`과 `flatMap`, 그리고 `stream.toList()`와 `Collectors.toList()` / `Collectors.toMap()`에 대한 설명으로 옳은 것은?',
    options: [
      '`flatMap`은 1:1 변환을 수행해 `Stream<List<String>>` 중첩 구조를 그대로 유지한다.',
      'Java 16+ `stream.toList()`는 수정 불가능한 불변 리스트를 반환하고, `Collectors.toMap(k, v)`는 병합 함수 없이 중복 키를 만나면 `IllegalStateException`을 던진다.',
      '`stream.toList()`로 만든 리스트에 `.add("X")`를 호출하면 정상 추가되지만 `null` 원소는 처음부터 담을 수 없다.',
      '`Collectors.toMap(Order::category, Order::amount)`는 중복 키가 발생하면 자동으로 합계를 계산해 준다.',
      '`Collectors.toUnmodifiableList()`는 `null` 원소를 자유롭게 허용한다.',
    ],
    correctIndex: 1,
    explanation:
      '`flatMap`은 각 요소에서 나온 중첩 스트림(`o -> o.tags().stream()`)을 하나의 단일 스트림으로 평탄화합니다. Java 16+ `stream.toList()`는 불변 리스트를 반환(`null` 허용)하며, `Collectors.toMap`에서 중복 키를 합치려면 `(a, b) -> a + b` 병합 함수를 3번째 인자로 넘겨야 합니다.',
    optionExplanations: [
      '오답: `Stream<List<T>>`를 평탄화해 `Stream<T>`로 만드는 것이 `flatMap`이며 중첩을 유지하는 쪽은 `map`입니다.',
      '정답: Java 16+ `toList()`의 불변성과 `Collectors.toMap()`의 중복 키 병합 함수 미지정 시 예외 발생 규칙이 모두 정확합니다.',
      '오답: 반대로 `stream.toList()`는 불변이라 `.add()` 시 `UnsupportedOperationException`이 나며 `null` 원소는 허용합니다(`List.of`와 다른 점!).',
      '오답: 병합 함수(BinaryOperator)를 넘기지 않으면 중복 키에서 `IllegalStateException: Duplicate key`가 발생합니다.',
      '오답: `Collectors.toUnmodifiableList()`는 내부적으로 `null` 원소를 만나면 `NullPointerException`을 던집니다.',
    ],
  },
  {
    id: 'q-jstr-05',
    topicId: 'java-lambda-stream',
    subject: 'java',
    type: 'theory',
    difficulty: 'intermediate',
    question:
      '`parallelStream()` 사용 시 주의해야 할 함정으로 **옳지 않은 것**은?',
    options: [
      '별도 풀을 지정하지 않으면 애플리케이션 전역의 공용 `ForkJoinPool.commonPool()` 스레드를 사용한다.',
      '`parallelStream()` 내부에서 외부의 비동기 `ArrayList`에 `.forEach(list::add)`를 수행하면 Race Condition으로 데이터 유실이나 예외가 발생할 수 있다.',
      '블로킹 HTTP API 호출이나 DB 쿼리 작업을 `parallelStream()`에 넣으면 공용 풀이 고갈되어 다른 병렬 스트림·`CompletableFuture` 작업까지 지연될 수 있다.',
      '데이터 크기가 매우 작거나 `LinkedList`처럼 분할(`Spliterator`) 비용이 큰 컬렉션에서는 순차 `stream()`보다 느려질 수 있다.',
      '`parallelStream()`은 모든 연산을 무조건 `ArrayList`보다 빠르게 처리하므로 크기가 10개인 리스트 정렬에도 항상 `parallelStream()`을 붙여야 한다.',
    ],
    correctIndex: 4,
    explanation:
      '병렬 스트림은 스레드 분할·작업 훔치기(Work-stealing)·결과 병합에 상당한 오버헤드가 따르므로, 소량 데이터나 분할 비용이 높은 자료구조(`LinkedList`, `Stream.iterate`) 및 블로킹 I/O에서는 오히려 순차 스트림보다 느리거나 전체 서버 성능을 해칠 수 있습니다.',
    optionExplanations: [
      '오답(옳은 설명): 기본 병렬 스트림은 `ForkJoinPool.commonPool()`을 공유합니다.',
      '오답(옳은 설명): 비스레드 안전 컬렉션을 공유 변경하면 동시성 버그가 발생하므로 `collect`/`toList()` 등 환원 연산을 써야 합니다.',
      '오답(옳은 설명): CPU 바운드 연산 전용으로 설계된 공용 풀을 I/O 대기로 막으면 안 됩니다(I/O는 전용 `ExecutorService` 사용).',
      '오답(옳은 설명): `LinkedList`는 임의 분할이 어려워 병렬화 효율이 낮습니다.',
      '정답(옳지 않은 설명): 10개 수준의 소량 데이터에서는 스레드 스케줄링·병합 오버헤드가 작업량보다 훨씬 커서 순차 `stream()`이 훨씬 빠릅니다.',
    ],
  },
  {
    id: 'q-jstr-06',
    topicId: 'java-lambda-stream',
    subject: 'java',
    type: 'theory',
    difficulty: 'basic',
    question:
      '`Optional` 체이닝에서 `Optional.map`과 `Optional.flatMap`의 차이로 옳은 것은?',
    options: [
      '변환 함수가 이미 `Optional<U>`를 반환할 때 `opt.map(fn)`을 쓰면 `Optional<Optional<U>>`로 중첩되지만, `opt.flatMap(fn)`은 `Optional<U>`로 평탄화한다.',
      '`Optional.flatMap`은 내부 값이 비어 있을 때 자동으로 `NullPointerException`을 던진다.',
      '`Optional.map`은 `Stream`으로만 변환하고 `Optional`은 반환하지 못한다.',
      '값이 `null`일 수도 있는 객체를 `Optional`로 감쌀 때는 `Optional.of(nullableValue)`가 안전하다.',
      '`Optional.ifPresentOrElse`는 Java 8부터 기본 제공되었다.',
    ],
    correctIndex: 0,
    explanation:
      '`Optional.map`은 반환값을 자동으로 `Optional`로 감싸기 때문에, 매핑 함수 자체가 `Optional<U>`를 반환하는 경우에는 `flatMap`을 사용해야 이중 중첩(`Optional<Optional<U>>`)을 피할 수 있습니다. 또한 nullable 값은 반드시 `Optional.ofNullable()`로 감싸야 합니다.',
    optionExplanations: [
      '정답: 이미 `Optional`을 반환하는 메서드를 연쇄 호출할 때는 `flatMap`으로 중첩을 제거합니다.',
      '오답: `Optional`이 비어 있으면 `map`과 `flatMap` 모두 변환 함수를 실행하지 않고 그대로 `Optional.empty()`를 반환합니다.',
      '오답: `Optional.map`의 반환 타입은 변환된 `Optional<R>`입니다.',
      '오답: `Optional.of(null)`은 즉시 `NullPointerException`을 던지므로, `null` 가능성이 있다면 반드시 `Optional.ofNullable()`을 써야 합니다.',
      '오답: `ifPresentOrElse`와 `Optional.stream()`은 Java 9에서 추가되었습니다.',
    ],
  },
  {
    id: 'q-jstr-07',
    topicId: 'java-lambda-stream',
    subject: 'java',
    type: 'output-interpretation',
    difficulty: 'intermediate',
    question:
      '다음 Java 17 코드를 실행했을 때 콘솔 출력 결과(`filterCount`, `calls`, `result`)로 옳은 것은?',
    codeSnippet: `AtomicInteger filterCount = new AtomicInteger(0);
AtomicInteger fallbackCalls = new AtomicInteger(0);

List<String> words = List.of("a", "hello", "world", "java");
Optional<String> found = words.stream()
        .filter(w -> {
            filterCount.incrementAndGet();
            return w.length() >= 5;
        })
        .map(String::toUpperCase)
        .findFirst();

String r1 = found.orElse(makeFallback(fallbackCalls));
String r2 = found.orElseGet(() -> makeFallback(fallbackCalls));
System.out.println(filterCount.get() + ":" + fallbackCalls.get() + ":" + r1 + ":" + r2);
// makeFallback(c)는 c.incrementAndGet() 후 "NONE" 반환`,
    options: [
      '`4:0:HELLO:HELLO`',
      '`2:1:HELLO:HELLO`',
      '`2:2:HELLO:HELLO`',
      '`2:0:HELLO:HELLO`',
      '`4:1:NONE:HELLO`',
    ],
    correctIndex: 1,
    explanation:
      '1) `"a"`(false) -> `"hello"`(true -> `findFirst` 단축 종료)까지 2개 요소만 `filter`를 타므로 `filterCount = 2`입니다(`"world"`, `"java"` 미실행). 2) `found`에는 `"HELLO"`가 들어 있지만 `found.orElse(makeFallback(...))`는 Eager 평가라 `makeFallback`이 1회 실행됩니다(`fallbackCalls = 1`). 3) 이어지는 `orElseGet`은 값이 있으므로 실행되지 않아 최종 `2:1:HELLO:HELLO`가 출력됩니다.',
    optionExplanations: [
      '오답: `findFirst` Short-circuit으로 `filterCount`는 2이며, `orElse(makeFallback(...))`는 값이 있어도 실행되어 `fallbackCalls`가 1 증가합니다.',
      '정답: Stream 단축 평가(`filterCount=2`)와 `Optional.orElse` Eager 평가(`fallbackCalls=1`)로 `2:1:HELLO:HELLO`가 출력됩니다.',
      '오답: `orElseGet`은 `found`가 비어 있지 않으므로 람다를 호출하지 않아 `fallbackCalls`는 2가 아닌 1입니다.',
      '오답: `orElse` 인자 `makeFallback(fallbackCalls)`는 `Optional`에 값이 있어도 무조건 호출됩니다.',
      '오답: `found`에는 `"HELLO"`가 들어 있으므로 `r1`과 `r2` 모두 `"HELLO"`를 반환합니다.',
    ],
  },
  {
    id: 'q-jstr-08',
    topicId: 'java-lambda-stream',
    subject: 'java',
    type: 'output-interpretation',
    difficulty: 'basic',
    question:
      '다음 `Optional` & Stream 수집 방식 비교표를 바탕으로 **옳지 않은 해석**을 고르세요.',
    resultTable: {
      id: 'q-jstr-optional-table',
      title: 'Optional & Stream 수집 메서드 비교표',
      sourceLibrary: 'java-stream',
      columns: ['표현식', '평가 / 가변성 특성', 'null / 예외 특성'],
      rows: [
        ['opt.orElse(expr)', '값 있어도 expr 즉시 평가', '빈 값이면 expr 반환'],
        ['opt.orElseGet(sup)', '빈 값일 때만 sup 지연 호출', '빈 값이면 sup.get() 반환'],
        ['stream.toList()', '불변(Unmodifiable) 리스트 (Java 16+)', 'null 원소 허용'],
        ['Collectors.toList()', '보통 가변 ArrayList 반환', 'null 원소 허용'],
      ],
      interpretationPoints: [
        '비용이 큰 폴백이나 부수효과 함수는 orElse 대신 orElseGet을 사용합니다.',
      ],
    },
    options: [
      '메서드 호출 결과를 기본값으로 넘길 때 불필요한 실행을 피하려면 첫 번째 행(`orElse`) 대신 두 번째 행(`orElseGet`)을 써야 한다.',
      '세 번째 행의 `stream.toList()` 반환 리스트에 `.add("new")`를 호출하면 `UnsupportedOperationException`이 발생한다.',
      '스트림 파이프라인에 `null` 요소가 섞여 들어올 수 있을 때도 세 번째 행의 `stream.toList()`는 `NPE` 없이 리스트로 수집할 수 있다.',
      '네 번째 행의 `Collectors.toList()`로 수집한 결과는 이후 정렬이나 원소 추가가 가능하지만, 가변성이 반드시 보장되어야 할 때는 `Collectors.toCollection(ArrayList::new)`가 더 명확하다.',
      '첫 번째 행의 `opt.orElse("DEFAULT")`처럼 단순 문자열 리터럴 상수를 전달할 때도 성능 저하를 막기 위해 `orElse`는 절대 쓰지 말아야 한다.',
    ],
    correctIndex: 4,
    explanation:
      '이미 평가되어 상수 풀에 존재하는 `"DEFAULT"` 리터럴이나 지역 변수를 전달할 때는 오히려 람다 객체 생성이 없는 `opt.orElse("DEFAULT")`가 간결하고 효율적입니다. `orElseGet`이 필요한 경우는 메서드 호출이나 새 객체 생성처럼 평가 비용·부수효과가 있을 때입니다.',
    optionExplanations: [
      '오답(옳은 설명): 메서드 호출 등 비용/부수효과가 있는 폴백은 지연 평가되는 `orElseGet`이 필수입니다.',
      '오답(옳은 설명): `stream.toList()`는 불변 리스트를 반환하므로 수정 메서드가 막혀 있습니다.',
      '오답(옳은 설명): `List.of()`나 `Collectors.toUnmodifiableList()`와 달리 `stream.toList()`는 `null` 원소를 허용합니다.',
      '오답(옳은 설명): `Collectors.toList()` Javadoc은 반환 리스트의 가변성을 엄격히 보장하지 않으므로 가변 보장이 필요하면 `toCollection(ArrayList::new)`가 권장됩니다.',
      '정답(옳지 않은 설명): 이미 평가된 리터럴 상수나 단순 변수는 `orElse("DEFAULT")`를 쓰는 것이 람다 할당 오버헤드 없이 가장 적절합니다.',
    ],
  },
];
