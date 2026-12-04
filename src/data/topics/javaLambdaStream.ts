import type { Topic } from '@/types/content';

export const javaLambdaStreamTopic: Topic = {
  id: 'java-lambda-stream',
  order: 6,
  subject: 'java',
  category: 'java-stream',
  title: '람다, 함수형 인터페이스와 Stream API',
  titleEn: 'Lambdas, Functional Interfaces, Stream API & Optional Patterns',
  summary:
    '4대 표준 함수형 인터페이스와 effectively final 규칙, Stream의 지연 연산(Lazy Evaluation)과 Short-circuit 동작, Optional.orElse vs orElseGet 평가 시점, 그리고 parallelStream()의 동시성 함정을 정리합니다.',
  tags: ['함수형 인터페이스', 'Stream 지연 연산', 'orElse vs orElseGet', 'toList', 'parallelStream'],
  theory: {
    overview:
      'Java 8에서 도입된 람다와 Stream API는 컬렉션 처리를 선언형 파이프라인으로 표현하게 해주지만, 지연 연산(Lazy Evaluation)과 `Optional`의 평가 시점을 정확히 이해하지 못하면 성능 저하나 미묘한 부수효과 버그로 이어집니다. 특히 `Optional.orElse` vs `orElseGet` 구분, Java 16+ `toList()` vs `Collectors.toList()` 불변성 차이, `parallelStream()`의 공용 스레드 풀 공유 위험은 실무에서 가장 자주 문제 되는 핵심 포인트입니다.',
    keyPoints: [
      '함수형 인터페이스는 추상 메서드가 단 1개인 인터페이스(`@FunctionalInterface` 권장)이며, `java.util.function`의 4대 핵심은 `Function<T,R>`(변환), `Predicate<T>`(조건 검사), `Consumer<T>`(소비), `Supplier<T>`(지연 공급)입니다.',
      '람다 내부에서 외부 지역 변수를 참조할 때는 그 변수가 `final`이거나 선언 후 재할당되지 않는 **effectively final**이어야 합니다(지역 변수는 Stack에 있어 스레드 안전 및 수명 불일치 방지를 위해 값을 캡처하기 때문).',
      'Stream 파이프라인은 `생성 -> 중간 연산(filter, map, flatMap, sorted) -> 최종 연산(collect, toList, count, findFirst)`으로 구성됩니다. 중간 연산은 **지연(Lazy) 평가**되므로 최종 연산이 호출되기 전까지는 실행되지 않으며, `findFirst`/`limit`/`anyMatch` 같은 단축(Short-circuit) 연산과 결합 시 최소 요소만 처리합니다.',
      '`Optional.orElse(defaultVal)` vs `Optional.orElseGet(Supplier)`: `orElse`는 `Optional`에 값이 이미 존재해도 기본값 표현식을 **무조건 즉시(Eager) 실행**하지만, `orElseGet`은 값이 비어 있을 때만 `Supplier`를 **지연(Lazy) 호출**합니다.',
      '`parallelStream()`은 별도 설정 없이 모든 호출이 **공용 풀**(`ForkJoinPool.commonPool()`)을 공유하므로, 내부에 네트워크/DB 블로킹 I/O를 넣으면 애플리케이션 전체 병렬 작업이 마비될 수 있고 외부 가변 컬렉션 공유 시 Race Condition이 발생합니다.',
    ],
    formulas: [],
    assumptions: [
      'Java 16+ `stream.toList()`는 불변(`UnmodifiableList`)을 반환하지만 `null` 요소를 허용하고, `Collectors.toList()`는 보통 가변 `ArrayList`를 반환하며(스펙상 가변성 미보장이지만 실구현은 `ArrayList`), `Collectors.toUnmodifiableList()`는 불변이면서 `null` 요소를 금지(`NPE`)합니다.',
      '한 번 최종 연산을 수행한 `Stream`은 닫히므로 같은 `Stream` 변수에 최종 연산을 두 번 호출하면 `IllegalStateException`이 발생합니다.',
      '`Optional`은 메서드 **반환 타입**으로 "결과 없음"을 표현할 때만 사용하며, 클래스 필드, 메서드 매개변수, 컬렉션(`List`)을 감싸는 용도로는 사용하지 않습니다(빈 컬렉션은 `List.of()` 반환).',
    ],
    examTraps: [
      {
        id: 'trap-jstr-orelse-eager',
        title: 'Optional.orElse(메서드호출()) Eager 평가 함정',
        trap: '`opt.orElse(createFallback())`도 값이 존재하면 `createFallback()` 메서드가 실행되지 않을 것이라 생각합니다.',
        correction:
          '`orElse()`는 일반 메서드 호출이므로 자바 인자 평가 규칙에 따라 `Optional` 값이 있어도 `createFallback()`이 **먼저 실행**됩니다. DB 조회·객체 생성·부수효과가 있는 대체 로직은 반드시 `opt.orElseGet(() -> createFallback())`를 써야 합니다.',
      },
      {
        id: 'trap-jstr-lazy-and-reuse',
        title: '최종 연산 누락(무실행)과 소비된 Stream 재사용 함정',
        trap: '`list.stream().filter(...).map(...)`만 작성하고 결과를 기다리거나, `Stream<T> s`를 변수에 담아 `.count()`와 `.toList()`를 연속 호출합니다.',
        correction:
          '중간 연산은 Lazy이므로 최종 연산이 없으면 파이프라인이 전혀 실행되지 않습니다. 또한 Stream은 1회용이므로 최종 연산 후 재사용 시 `IllegalStateException: stream has already been operated upon or closed`가 발생합니다.',
      },
      {
        id: 'trap-jstr-tomap-duplicate',
        title: 'Collectors.toMap() 중복 키 예외 및 effectively final / 병렬 가변 상태 함정',
        trap: '`Collectors.toMap(Order::category, Order::amount)`로 그룹별 집계를 시도하거나, `parallelStream().forEach(x -> resultList.add(x))`로 병렬 수집합니다.',
        correction:
          '`toMap`은 병합 함수(3번째 인자 `(a, b) -> a + b`) 없이 중복 키를 만나면 `IllegalStateException: Duplicate key`를 던집니다(그룹 합계에는 `groupingBy` 권장). 또한 람다에서 지역 기본형 변수 수정은 `effectively final` 위반 컴파일 에러이며, `parallelStream`에서 `ArrayList.add`는 데이터 유실/예외를 일으킵니다.',
      },
      {
        id: 'trap-jstr-parallel-blocking',
        title: '소량 데이터·LinkedList·블로킹 I/O에서의 parallelStream() 남용 함정',
        trap: '`parallelStream()`만 붙이면 무조건 단일 스레드 `stream()`보다 빨라진다고 생각합니다.',
        correction:
          '소량 데이터나 `LinkedList`처럼 분할(`Spliterator`) 비용이 큰 자료구조는 스레드 분할 오버헤드가 더 큽니다. 특히 HTTP/DB I/O 작업을 넣으면 전역 `ForkJoinPool.commonPool()` 스레드가 블로킹되어 전체 시스템 응답 지연이 발생합니다.',
      },
    ],
    nuanceComparisons: [
      {
        id: 'nuance-jstr-orelse-vs-orelseget',
        leftLabel: '`Optional.orElse(T value)` (즉시 평가)',
        rightLabel: '`Optional.orElseGet(Supplier<T>)` (지연 평가)',
        difference:
          '`orElse`는 값 존재 여부와 무관하게 인자 표현식을 먼저 계산하고, `orElseGet`은 `Optional`이 비어 있을 때만 람다(`Supplier`)를 실행합니다.',
        whenToUse:
          '이미 존재하는 상수·변수(`"UNKNOWN"`, `List.of()`)에는 `orElse`를, 메서드 호출·새 객체 생성·I/O 폴백에는 `orElseGet`을 사용합니다.',
      },
      {
        id: 'nuance-jstr-map-vs-flatmap',
        leftLabel: '`map` (1:1 변환 · 구조 유지)',
        rightLabel: '`flatMap` (1:N 변환 · 평탄화)',
        difference:
          '`map`은 각 요소를 1개의 새 값으로 변환하므로 중첩 스트림(`Stream<List<T>>`)이나 중첩 `Optional<Optional<T>>`가 생길 수 있습니다. `flatMap`은 변환 결과를 단일 스트림/옵셔널로 평탄화(Flatten)합니다.',
        whenToUse:
          '단순 필드 추출에는 `map`을, 주문마다 딸린 태그 목록(`o -> o.tags().stream()`)을 하나의 리스트로 합치거나 `Optional` 반환 메서드를 연쇄할 때는 `flatMap`을 사용합니다.',
      },
      {
        id: 'nuance-jstr-tolist-variants',
        leftLabel: '`stream.toList()` (Java 16+)',
        rightLabel: '`collect(Collectors.toList())`',
        difference:
          '`stream.toList()`는 수정 불가능한 불변 리스트를 반환하며 `null` 원소를 허용합니다. `Collectors.toList()`는 기존 관례상 가변 `ArrayList`를 반환해 이후 `.add()`/`.sort()` 수정이 가능합니다.',
        whenToUse:
          '반환 후 변경하지 않을 읽기 전용 결과에는 간결한 `.toList()`를, 호출 후 추가로 요소를 더 넣거나 정렬해야 할 때만 `Collectors.toCollection(ArrayList::new)`를 사용합니다.',
      },
    ],
  },
  java: {
    snippets: [
      {
        id: 'java-stream-lazy-shortcircuit',
        title: 'Stream 지연 연산 + Short-circuit 실행 순서 및 groupingBy',
        library: 'java-stream',
        description:
          '수직 실행(요소 하나씩 파이프라인 통과) + Short-circuit(findFirst)으로 불필요한 연산이 생략되는 모습과 groupingBy 집계를 확인합니다.',
        code: `import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

public class StreamPipelineDemo {
    record Item(String name, String category, int price) {}

    public static void main(String[] args) {
        List<Item> items = List.of(
                new Item("Pen", "OFFICE", 2000),
                new Item("Monitor", "TECH", 300000),
                new Item("Laptop", "TECH", 1500000)
        );

        // 수직 처리(Loop Fusion) + findFirst 조기 종료: Laptop은 filter조차 안 탐
        Optional<String> firstTech = items.stream()
                .filter(i -> {
                    System.out.println("filter: " + i.name());
                    return i.category().equals("TECH");
                })
                .map(Item::name)
                .findFirst();

        System.out.println("firstTech = " + firstTech.orElse("NONE"));

        Map<String, Integer> sumByCat = items.stream()
                .collect(Collectors.groupingBy(Item::category, Collectors.summingInt(Item::price)));
        System.out.println("sumByCat = " + sumByCat);
    }
}`,
        notes: [
          '콘솔에 "filter: Pen"과 "filter: Monitor"만 출력되고 "Laptop"은 처리되지 않습니다(Short-circuit).',
          '단, sorted()나 distinct() 같은 상태 저장(Stateful) 중간 연산이 들어가면 전체 요소를 모은 뒤 다음 단계로 넘어가므로 단축 효과가 제한될 수 있습니다.',
        ],
      },
      {
        id: 'java-optional-orelse-vs-orelseget',
        title: 'Optional.orElse() vs orElseGet() 호출 횟수 및 parallelStream 안전 수집',
        library: 'java-stream',
        description:
          '값이 이미 존재하는 Optional에서 orElse와 orElseGet의 실행 횟수 차이와 병렬 스트림의 올바른 collect 사용법을 비교합니다.',
        code: `import java.util.Optional;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.stream.IntStream;

public class OptionalAndParallelDemo {
    static String expensiveDefault(AtomicInteger counter, String label) {
        counter.incrementAndGet();
        System.out.println("executed: " + label);
        return "DEFAULT";
    }

    public static void main(String[] args) {
        AtomicInteger counter = new AtomicInteger(0);
        Optional<String> present = Optional.of("REAL_VALUE");

        // 값이 있어도 expensiveDefault("orElse")가 실행됨!
        String v1 = present.orElse(expensiveDefault(counter, "orElse"));
        // 값이 있으므로 람다가 실행되지 않음!
        String v2 = present.orElseGet(() -> expensiveDefault(counter, "orElseGet"));

        System.out.println("v1=" + v1 + ", v2=" + v2 + ", calls=" + counter.get()); // calls=1

        // 병렬 스트림은 외부 ArrayList에 add 하지 말고 collect/sum 등 환원 연산 사용
        int parallelSum = IntStream.rangeClosed(1, 100).parallel().sum();
        System.out.println("parallelSum = " + parallelSum); // 5050
    }
}`,
        notes: [
          'present.orElse(...)는 counter를 1 증가시키지만 present.orElseGet(...)은 counter를 증가시키지 않습니다.',
          '반드시 상수나 이미 준비된 변수만 orElse()에 전달하고, 메서드 호출이나 new 객체 생성은 orElseGet()에 전달하세요.',
        ],
      },
    ],
    resultTables: [
      {
        id: 'java-optional-and-list-table',
        title: 'Optional 폴백 메서드 & Stream 리스트 수집 방식 비교표',
        sourceLibrary: 'java-stream',
        description:
          '실무에서 혼동하기 쉬운 Optional 종료 메서드와 Stream 컬렉션 반환 메서드의 차이를 정리한 표입니다.',
        columns: ['메서드 / 표현식', '평가 / 가변성 특성', 'null 원소 / 빈 값 동작', '권장 용도'],
        rows: [
          ['opt.orElse(expr)', '값이 있어도 expr 즉시(Eager) 평가', '빈 값이면 expr 반환', '이미 생성된 상수/기본 변수 전달'],
          ['opt.orElseGet(supplier)', '빈 값일 때만 supplier 지연(Lazy) 호출', '빈 값이면 supplier.get() 실행', '메서드 호출, 객체 생성, DB/API 폴백'],
          ['opt.orElseThrow(exSup)', '빈 값일 때만 예외 객체 생성 후 throw', '값 있으면 언래핑 반환', '필수 도메인 값 누락 시 명시적 예외 전파'],
          ['stream.toList()', '불변(Unmodifiable) 리스트 (Java 16+)', 'null 원소 허용', '읽기 전용 결과 반환 표준'],
          ['collect(Collectors.toList())', '일반적으로 가변 ArrayList 반환', 'null 원소 허용', '이후 add/sort 등 수정 필요 시(가급적 toCollection)'],
        ],
        interpretationPoints: [
          '`orElseThrow()`(인자 없음, Java 10+)는 값이 없을 때 `NoSuchElementException`을 던지며, 커스텀 예외가 필요하면 `orElseThrow(() -> new CustomException(...))`를 사용합니다.',
          'Java 16 이상에서는 불변 리스트를 원할 때 `collect(Collectors.toList())` 대신 간결한 `.toList()`를 우선 사용합니다.',
        ],
      },
      {
        id: 'java-stream-lazy-trace-table',
        title: 'Stream 지연 연산(Loop Fusion) + findFirst 단축 추적 결과표',
        sourceLibrary: 'java-stream',
        description:
          '`[Pen(OFFICE), Monitor(TECH), Laptop(TECH)]` 입력에서 `.filter(TECH).map(name).findFirst()` 실행 시 요소별 단계 추적표입니다.',
        columns: ['처리 순서', '요소', 'filter 실행', 'map 실행', '파이프라인 상태'],
        rows: [
          ['1', 'Pen (OFFICE)', '실행 (결과 false)', '건너뜀', '다음 요소로 진행'],
          ['2', 'Monitor (TECH)', '실행 (결과 true)', '실행 ("Monitor")', 'findFirst 조건 충족 -> 즉시 종료'],
          ['3', 'Laptop (TECH)', '실행 안 함', '실행 안 함', 'Short-circuit으로 순회 생략'],
        ],
        interpretationPoints: [
          'Stream 중간 연산은 컬렉션 전체에 대해 `filter`를 한 번 다 돌고 `map`을 도는 수평 방식이 아니라, 각 요소가 파이프라인을 수직으로 통과하며 `findFirst` 같은 단축 연산 시 즉시 중단됩니다.',
          '이 지연 평가 특성 덕분에 대용량 데이터나 무한 스트림(`Stream.iterate`)에서도 필요한 개수만큼만 연산하고 안전하게 종료할 수 있습니다.',
        ],
      },
    ],
  },
  practiceMissions: [
    {
      id: 'mission-java-stream-optional-pipeline',
      title: 'Stream 조건 집계(groupingBy) · flatMap · Optional 지연 평가 구현',
      difficulty: 'intermediate',
      description:
        '반복문 명령형 코드를 선언형 Stream API와 지연 `Optional.orElseGet()`으로 리팩토링하여 1) 최소 금액 이상 카테고리별 합계(`sumByCategory`), 2) 최고 금액 주문 제목 조회 또는 지연 폴백(`findTopTitleOrDefault`), 3) 중복 제거·정렬된 태그 목록(`extractDistinctTags`)을 완성하세요.',
      starterCode: `import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.function.Supplier;
import java.util.stream.Collectors;

public class Main {
    record Order(String title, String category, int amount, List<String> tags) {}

    // TODO 1: stream().filter(...).collect(Collectors.groupingBy(..., Collectors.summingInt(...)))로 리팩토링하세요.
    public static Map<String, Integer> sumByCategory(List<Order> orders, int minAmount) {
        Map<String, Integer> result = new HashMap<>();
        for (Order o : orders) {
            if (o.amount() >= minAmount) {
                result.merge(o.category(), o.amount(), Integer::sum);
            }
        }
        return result;
    }

    // TODO 2: Stream + Optional을 사용하되, 값이 있을 때는 fallbackSupplier가 호출되지 않도록 orElseGet을 사용하세요.
    public static String findTopTitleOrDefault(
            List<Order> orders,
            String category,
            Supplier<String> fallbackSupplier) {
        // 힌트: orders.stream().filter(...).max(...).map(Order::title).orElseGet(...)
        return fallbackSupplier.get();
    }

    // TODO 3: flatMap으로 모든 tags를 평탄화한 뒤 distinct().sorted().toList()를 반환하세요.
    public static List<String> extractDistinctTags(List<Order> orders) {
        return List.of();
    }

    public static void main(String[] args) {
        List<Order> orders = List.of(
                new Order("Keyboard", "TECH", 120, List.of("office", "usb")),
                new Order("Monitor", "TECH", 300, List.of("display", "office")),
                new Order("Coffee", "FOOD", 15, List.of("drink"))
        );

        System.out.println("totals=" + sumByCategory(orders, 100));

        int[] fallbackCalls = {0};
        String topTech = findTopTitleOrDefault(orders, "TECH", () -> {
            fallbackCalls[0]++;
            return "NONE";
        });
        String topBook = findTopTitleOrDefault(orders, "BOOK", () -> {
            fallbackCalls[0]++;
            return "NONE";
        });
        System.out.println("topTech=" + topTech + ",topBook=" + topBook + ",calls=" + fallbackCalls[0]);
        System.out.println("tags=" + extractDistinctTags(orders));
    }
}`,
      testCases: [
        {
          id: 'tc-u6-grouping',
          name: 'Stream filter + groupingBy 카테고리별 합계',
          input: 'sumByCategory(orders, 100)',
          expectedOutput: 'totals={TECH=420}',
          scenario: 'amount >= 100인 TECH 주문 2건(120 + 300)만 필터링되어 카테고리별 합계 420을 계산해야 합니다.',
        },
        {
          id: 'tc-u6-orelseget-lazy',
          name: 'Optional.orElseGet 지연 평가 검증',
          input: 'findTopTitleOrDefault(TECH) & findTopTitleOrDefault(BOOK)',
          expectedOutput: 'topTech=Monitor,topBook=NONE,calls=1',
          scenario: 'TECH 조회 시에는 fallbackSupplier가 실행되지 않고(calls=0), BOOK 조회 시에만 1회 실행되어야 합니다.',
        },
        {
          id: 'tc-u6-flatmap-tags',
          name: 'flatMap + distinct + sorted 태그 추출',
          input: 'extractDistinctTags(orders)',
          expectedOutput: 'tags=[display, drink, office, usb]',
          scenario: '중복 태그("office")가 제거되고 사전순으로 정렬된 불변 리스트를 반환해야 합니다.',
        },
      ],
      validationRules: [
        {
          id: 'rule-u6-groupingby',
          label: 'Collectors.groupingBy와 summingInt 기반 Stream 집계',
          pattern: 'Collectors\\.groupingBy\\s*\\([\\s\\S]*?Collectors\\.summingInt',
          feedback: '`sumByCategory`를 `orders.stream().filter(...).collect(Collectors.groupingBy(Order::category, Collectors.summingInt(Order::amount)))`로 작성하세요.',
        },
        {
          id: 'rule-u6-orelseget',
          label: 'Optional.orElseGet(fallbackSupplier) 지연 평가 적용',
          pattern: '\\.max\\s*\\([\\s\\S]*?\\.map\\s*\\([\\s\\S]*?\\.orElseGet\\s*\\(\\s*fallbackSupplier\\s*\\)',
          feedback: '`findTopTitleOrDefault`에서 `max(...).map(Order::title).orElseGet(fallbackSupplier)`를 사용하세요 (`orElse(fallbackSupplier.get())` 금지).',
        },
        {
          id: 'rule-u6-flatmap-tolist',
          label: 'flatMap -> distinct -> sorted -> toList 파이프라인',
          pattern: '\\.flatMap\\s*\\([\\s\\S]*?\\.distinct\\s*\\([\\s\\S]*?\\.sorted\\s*\\([\\s\\S]*?\\.toList\\s*\\(',
          feedback: '`extractDistinctTags`에서 `.flatMap(...).distinct().sorted().toList()` 파이프라인을 완성하세요.',
        },
      ],
      solutionCode: `import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.function.Supplier;
import java.util.stream.Collectors;

public class Main {
    record Order(String title, String category, int amount, List<String> tags) {}

    public static Map<String, Integer> sumByCategory(List<Order> orders, int minAmount) {
        return orders.stream()
                .filter(o -> o.amount() >= minAmount)
                .collect(Collectors.groupingBy(
                        Order::category,
                        Collectors.summingInt(Order::amount)
                ));
    }

    public static String findTopTitleOrDefault(
            List<Order> orders,
            String category,
            Supplier<String> fallbackSupplier) {
        return orders.stream()
                .filter(o -> o.category().equals(category))
                .max(Comparator.comparingInt(Order::amount))
                .map(Order::title)
                .orElseGet(fallbackSupplier);
    }

    public static List<String> extractDistinctTags(List<Order> orders) {
        return orders.stream()
                .flatMap(o -> o.tags().stream())
                .distinct()
                .sorted()
                .toList();
    }

    public static void main(String[] args) {
        List<Order> orders = List.of(
                new Order("Keyboard", "TECH", 120, List.of("office", "usb")),
                new Order("Monitor", "TECH", 300, List.of("display", "office")),
                new Order("Coffee", "FOOD", 15, List.of("drink"))
        );

        System.out.println("totals=" + sumByCategory(orders, 100));

        int[] fallbackCalls = {0};
        String topTech = findTopTitleOrDefault(orders, "TECH", () -> {
            fallbackCalls[0]++;
            return "NONE";
        });
        String topBook = findTopTitleOrDefault(orders, "BOOK", () -> {
            fallbackCalls[0]++;
            return "NONE";
        });
        System.out.println("topTech=" + topTech + ",topBook=" + topBook + ",calls=" + fallbackCalls[0]);
        System.out.println("tags=" + extractDistinctTags(orders));
    }
}`,
      solutionExplanation:
        '`sumByCategory`는 `filter` + `Collectors.groupingBy` + `Collectors.summingInt`로 조건부 집계를 간결하게 처리합니다. `findTopTitleOrDefault`는 `.orElse(fallbackSupplier.get())` 대신 `.orElseGet(fallbackSupplier)`를 써서 값이 존재하는 `"TECH"` 조회 시 폴백 람다가 아예 실행되지 않도록 했으며(`calls=1`), `extractDistinctTags`는 `flatMap`으로 중첩 `List<String>`을 평탄화한 뒤 중복 제거 및 정렬을 수행합니다.',
    },
  ],
};
