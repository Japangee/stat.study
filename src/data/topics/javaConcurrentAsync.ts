import type { Topic } from '@/types/content';

export const javaConcurrentAsyncTopic: Topic = {
  id: 'java-concurrent-async',
  order: 8,
  subject: 'java',
  category: 'java-concurrency',
  title: 'java.util.concurrent와 비동기 프로그래밍',
  titleEn: 'ExecutorService, ConcurrentHashMap & CompletableFuture Async Pipelines',
  summary:
    'ExecutorService 스레드 풀 설계와 안전한 종료, ConcurrentHashMap의 CAS + 버킷 락 및 computeIfAbsent 규약, 그리고 CompletableFuture 비동기 파이프라인(thenApply/thenCompose/thenCombine)과 예외 복구(exceptionally/handle)를 정리합니다.',
  tags: ['ExecutorService', 'ConcurrentHashMap', 'CompletableFuture', 'thenCompose', 'exceptionally'],
  theory: {
    overview:
      '스레드를 매 요청마다 직접 생성(`new Thread()`)하면 OS 스레드 생성·컨텍스트 스위칭 비용이 폭증합니다. `java.util.concurrent` 패키지는 작업 제출과 실행 스레드 관리를 분리하는 `ExecutorService`, 높은 동시성 처리량을 내는 `ConcurrentHashMap`, 그리고 논블로킹 비동기 조합과 예외 복구를 선언형으로 연결하는 `CompletableFuture`를 제공합니다.',
    keyPoints: [
      '`ExecutorService`는 스레드 풀을 재사용하여 작업을 처리합니다. 실무에서는 `Executors.newFixedThreadPool`(무제한 `LinkedBlockingQueue` OOM 위험)이나 `newCachedThreadPool`(무제한 스레드 폭증 위험)보다 `ThreadPoolExecutor`로 core/max 스레드 수·Bounded Queue 용량·거부 정책(`RejectedExecutionHandler`)을 직접 제어하는 것이 안전합니다.',
      '사용이 끝난 `ExecutorService`는 반드시 `shutdown()`(대기 작업 완료 후 종료)과 `awaitTermination()`(타임아웃 시 `shutdownNow()`)을 호출해야 비데몬(Non-daemon) 워커 스레드가 남아 JVM이 종료되지 않는 문제를 막을 수 있습니다.',
      'Java 8+ `ConcurrentHashMap`은 전체 맵 락 대신 **CAS 연산**과 버킷 헤드 단위 `synchronized`를 결합해 동시 쓰기 성능을 극대화합니다. 단 `null` 키와 `null` 값을 모두 금지(`NullPointerException`)하며, 복합 연산은 `if (!map.containsKey)` 대신 원자적 `computeIfAbsent()`를 사용해야 합니다.',
      '`CompletableFuture`는 `supplyAsync(supplier, customExecutor)`로 별도 풀에서 비동기 작업을 시작하고, `thenApply`(동기 값 변환), `thenCompose`(비동기 작업 연쇄 평탄화), `thenCombine`(서로 독립적인 두 비동기 결과 병합)으로 파이프라인을 구성합니다.',
      '비동기 단계 중 발생한 예외는 `exceptionally(ex -> fallback)`(실패 시에만 대체값 복구) 또는 `handle((result, ex) -> ...)`(성공·실패 모두 통합 처리)로 복구할 수 있으며, 미복구 상태로 `.join()` 호출 시 `CompletionException`이 던져집니다.',
    ],
    formulas: [],
    assumptions: [
      '`CompletableFuture.supplyAsync(supplier)`에 2번째 인자(`Executor`)를 생략하면 공용 `ForkJoinPool.commonPool()`을 사용하므로, 블로킹 네트워크/DB I/O 작업에는 반드시 전용 I/O `ExecutorService`를 전달해야 합니다.',
      '`ConcurrentHashMap.computeIfAbsent(key, fn)`의 매핑 람다 내부에서 같은 맵의 다른 키까지 재귀적으로 수정(`put`/`computeIfAbsent`)하려 들면 버킷 락 경합으로 데드락 또는 `IllegalStateException`이 발생할 수 있습니다.',
      '`thenApply` vs `thenApplyAsync`: 접미사 `Async`가 없으면 앞선 단계를 완료한 스레드(또는 이미 완료된 경우 호출 스레드)에서 동기 실행되고, `Async`를 붙이면 지정된 Executor(또는 commonPool)에 새 태스크로 제출됩니다.',
    ],
    examTraps: [
      {
        id: 'trap-jca-chm-null-checkthenact',
        title: 'ConcurrentHashMap의 null 금지 및 Check-Then-Act 경쟁 함정',
        trap: '`ConcurrentHashMap`도 `HashMap`처럼 `null` 값을 저장할 수 있고, `if (!map.containsKey(k)) map.put(k, v);`로 안전하게 초기화된다고 생각합니다.',
        correction:
          '`ConcurrentHashMap`은 조회(`get`) 결과가 "키 부재"인지 "값이 null"인지 동시성 환경에서 모호해지는 것을 막기 위해 `null` 키와 `null` 값 모두 `NullPointerException`을 던집니다. 또한 `containsKey` 후 `put`은 비원자적이므로 `putIfAbsent`나 `computeIfAbsent`를 써야 합니다.',
      },
      {
        id: 'trap-jca-commonpool-io',
        title: 'CompletableFuture.supplyAsync()에서 Executor 생략으로 인한 공용 풀 고갈',
        trap: '외부 HTTP API 호출이나 DB 쿼리를 `CompletableFuture.supplyAsync(() -> callApi())`처럼 풀 지정 없이 실행합니다.',
        correction:
          'CPU 코어 수-1 규모의 전역 `ForkJoinPool.commonPool()`이 블로킹 I/O 대기로 모두 막혀 같은 JVM의 `parallelStream()`과 다른 비동기 작업까지 연쇄 지연됩니다. I/O 작업에는 반드시 전용 `Executor`를 두 번째 인자로 넘겨야 합니다.',
      },
      {
        id: 'trap-jca-thenapply-vs-thencompose',
        title: 'thenApply vs thenCompose 중첩 오류 및 join/get 예외 차이 혼동',
        trap: '반환 타입이 `CompletableFuture<Order>`인 메서드를 `.thenApply(id -> fetchOrderAsync(id))`에 넘겨 깔끔하게 `CompletableFuture<Order>`가 될 것이라 생각합니다.',
        correction:
          '`thenApply`에 비동기 함수를 넘기면 `CompletableFuture<CompletableFuture<Order>>`로 **이중 중첩**됩니다. 비동기 Future 체이닝에는 반드시 `thenCompose`를 써야 평탄화됩니다. 또한 `get()`은 Checked(`ExecutionException`/`InterruptedException`), `join()`은 Unchecked(`CompletionException`)를 던집니다.',
      },
      {
        id: 'trap-jca-fixed-cached-pool-oom',
        title: 'Executors 팩토리 메서드(Fixed/Cached) 무제한 큐·스레드 폭증 및 shutdown 누락',
        trap: '운영 서버에서 `Executors.newCachedThreadPool()`이나 `Executors.newFixedThreadPool()`을 아무 제한 없이 쓰고 `shutdown()`도 호출하지 않습니다.',
        correction:
          '`newFixedThreadPool`은 큐 크기가 `Integer.MAX_VALUE`라 처리 속도보다 요청이 많으면 OOM이 나고, `newCachedThreadPool`은 스레드 수 상한이 `Integer.MAX_VALUE`라 스레드가 폭증합니다. 또한 `shutdown()`을 호출하지 않으면 비데몬 워커 스레드 때문에 프로그램이 종료되지 않습니다.',
      },
    ],
    nuanceComparisons: [
      {
        id: 'nuance-jca-future-vs-cf',
        leftLabel: '`Future<T>` (Java 5)',
        rightLabel: '`CompletableFuture<T>` (Java 8+)',
        difference:
          '`Future`는 결과를 얻으려면 `.get()`으로 스레드를 블로킹해야 하고 여러 비동기 작업을 콜백으로 결합하거나 예외 복구 파이프라인을 구성할 수 없습니다. `CompletableFuture`는 논블로킹 체이닝, 조합, 예외 복구를 모두 지원합니다.',
        whenToUse:
          '단순 백그라운드 작업 취소/완료 대기만 필요하면 `Future`를, 여러 외부 호출을 병렬 조합하고 폴백 처리할 때는 `CompletableFuture`를 사용합니다.',
      },
      {
        id: 'nuance-jca-apply-compose-combine',
        leftLabel: '`thenApply` vs `thenCompose`',
        rightLabel: '`thenCombine` (독립 2개 병렬 병합)',
        difference:
          '`thenApply`는 결과 값(`T -> U`)을 동기 변환하고, `thenCompose`는 앞선 결과에 의존하는 **순차 비동기 작업**(`T -> CompletableFuture<U>`)을 평탄화합니다. `thenCombine`은 서로 독립적으로 이미 실행 중인 두 `CompletableFuture`가 모두 끝났을 때 결과를 합칩니다.',
        whenToUse:
          '단순 값 가공은 `thenApply`, "사용자 조회 후 해당 ID로 주문 조회"는 `thenCompose`, "회원 등급 조회와 쿠폰 조회를 동시에 실행해 합산"은 `thenCombine`을 선택합니다.',
      },
      {
        id: 'nuance-jca-syncmap-vs-chm',
        leftLabel: '`Collections.synchronizedMap(HashMap)`',
        rightLabel: '`ConcurrentHashMap`',
        difference:
          '`synchronizedMap`은 맵 인스턴스 전체에 단일 락을 걸어 읽기조차 직렬화되지만 `null` 키/값을 허용합니다. `ConcurrentHashMap`은 읽기 Lock-free 및 버킷 단위 락으로 높은 동시성을 제공하지만 `null`을 허용하지 않습니다.',
        whenToUse:
          '멀티스레드 캐시·집계 맵에는 거의 항상 `ConcurrentHashMap`을 사용합니다.',
      },
    ],
  },
  java: {
    snippets: [
      {
        id: 'java-completablefuture-combine-fallback',
        title: '전용 Executor 기반 CompletableFuture 병렬 조합 & exceptionally 폴백',
        library: 'java-concurrent',
        description:
          '두 독립 비동기 작업을 병렬 실행하고, 한쪽 예외를 exceptionally로 복구한 뒤 thenCombine으로 최종 합산하며 ExecutorService를 안전하게 종료합니다.',
        code: `import java.util.concurrent.CompletableFuture;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class AsyncCheckoutDemo {
    public static void main(String[] args) {
        ExecutorService ioPool = Executors.newFixedThreadPool(2);
        try {
            CompletableFuture<Integer> userPointsFuture = CompletableFuture
                    .supplyAsync(() -> 1000, ioPool);

            CompletableFuture<Integer> couponDiscountFuture = CompletableFuture
                    .<Integer>supplyAsync(() -> {
                        throw new IllegalStateException("쿠폰 서버 타임아웃");
                    }, ioPool)
                    .exceptionally(ex -> {
                        System.out.println("fallback due to: " + ex.getMessage());
                        return 0; // 부분 실패 시 전체 결제가 깨지지 않도록 0원 폴백
                    });

            int totalBenefit = userPointsFuture
                    .thenCombine(couponDiscountFuture, Integer::sum)
                    .join();

            System.out.println("totalBenefit = " + totalBenefit); // 1000
        } finally {
            ioPool.shutdown(); // 비데몬 스레드 풀 종료 필수
        }
    }
}`,
        notes: [
          'exceptionally를 couponDiscountFuture 쪽에 붙여 두었으므로 쿠폰 장애가 발생해도 userPointsFuture(1000)는 정상 반영됩니다.',
          '만약 성공/실패 양쪽 결과를 함께 로깅하거나 변환해야 한다면 handle((val, ex) -> ...)를 사용하세요.',
        ],
      },
      {
        id: 'java-concurrenthashmap-atomic',
        title: 'ConcurrentHashMap 원자적 computeIfAbsent vs 잘못된 check-then-act',
        library: 'java-concurrent',
        description:
          '다중 스레드 환경에서 키별 리스트나 카운터를 안전하게 초기화·누적하는 ConcurrentHashMap 패턴을 보여줍니다.',
        code: `import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.LongAdder;

public class ConcurrentMapDemo {
    public static void main(String[] args) {
        ConcurrentHashMap<String, LongAdder> apiCounters = new ConcurrentHashMap<>();

        // 안전: 버킷 단위 원자적 초기화 후 lock-free LongAdder 증가
        apiCounters.computeIfAbsent("/orders", k -> new LongAdder()).increment();
        apiCounters.computeIfAbsent("/orders", k -> new LongAdder()).increment();

        // 안전: merge를 이용한 원자적 합산
        ConcurrentHashMap<String, Integer> stock = new ConcurrentHashMap<>();
        stock.merge("SKU-1", 10, Integer::sum);
        stock.merge("SKU-1", 5, Integer::sum);

        System.out.println("orders=" + apiCounters.get("/orders").sum()); // 2
        System.out.println("stock=" + stock.get("SKU-1"));               // 15
    }
}`,
        notes: [
          'apiCounters.put("/orders", null)처럼 null 값이나 null 키를 전달하면 즉시 NullPointerException이 발생합니다.',
          'containsKey() 확인 후 put()을 호출하는 2단계 코드는 두 스레드가 동시에 진입해 값을 덮어쓸 수 있으므로 반드시 computeIfAbsent 또는 merge를 쓰세요.',
        ],
      },
    ],
    resultTables: [
      {
        id: 'java-cf-methods-table',
        title: 'CompletableFuture 조합 및 예외 처리 메서드 비교표',
        sourceLibrary: 'java-concurrent',
        description: '자주 쓰이는 CompletableFuture 메서드별 입력 시그니처와 용도를 정리한 표입니다.',
        columns: ['메서드', '매개변수 / 동작', '반환 형태', '핵심 사용 시점'],
        rows: [
          ['thenApply(fn)', 'T -> U (동기 변환)', 'CompletableFuture<U>', '완료된 값을 다른 값으로 매핑'],
          ['thenCompose(fn)', 'T -> CF<U> (비동기 평탄화)', 'CompletableFuture<U>', '앞 단계 결과를 받아 다음 비동기 API 호출'],
          ['thenCombine(cf2, biFn)', '(T, U) -> R (독립 2개 결합)', 'CompletableFuture<R>', '두 독립 비동기 작업 완료 후 결과 병합'],
          ['exceptionally(fn)', 'Throwable -> T (오류 시만)', 'CompletableFuture<T>', '예외 발생 시 기본값으로 복구'],
          ['handle(biFn)', '(T, Throwable) -> U (항상)', 'CompletableFuture<U>', '정상 결과와 예외를 모두 분기해 새 타입 반환'],
        ],
        interpretationPoints: [
          '`thenCompose`는 Stream의 `flatMap`과 동일한 역할로 `CompletableFuture<CompletableFuture<U>>` 중첩을 방지합니다.',
          '`allOf(f1, f2, f3)`는 반환 타입이 `CompletableFuture<Void>`이므로 완료 후 각 Future의 `.join()`으로 결과를 모아 합쳐야 합니다.',
        ],
      },
      {
        id: 'java-executor-chm-risk-table',
        title: '스레드 풀 & ConcurrentHashMap 실전 장애 위험 요약표',
        sourceLibrary: 'java-concurrent',
        description: '동시성 유틸리티 설정 실수로 발생하는 대표적인 운영 장애와 예방법입니다.',
        columns: ['패턴 / 설정', '잠재 장애 원인', '안전한 대안'],
        rows: [
          ['Executors.newFixedThreadPool(N)', '무제한 LinkedBlockingQueue로 메모리 고갈(OOM)', 'ThreadPoolExecutor + ArrayBlockingQueue(bounded)'],
          ['Executors.newCachedThreadPool()', '최대 스레드 수 무제한으로 OS 스레드 폭증', '최대 풀 크기 제한 + CallerRunsPolicy 등 거부 정책'],
          ['supplyAsync(task) 풀 생략 + I/O', 'commonPool() 스레드 블로킹으로 전체 지연', 'I/O 전용 ExecutorService 2번째 인자 지정'],
          ['CHM if(!containsKey) put', '동시 진입 시 Check-Then-Act 덮어쓰기', 'computeIfAbsent / putIfAbsent / merge 원자 호출'],
        ],
        interpretationPoints: [
          'CPU 바운드 작업 풀 크기는 보통 `코어 수` 또는 `코어 수 + 1`로, I/O 바운드 작업은 대기 비율에 맞춰 전용 풀(또는 Java 21 Virtual Thread Executor)로 분리하는 것이 표준입니다.',
          '`ThreadPoolExecutor`의 큐가 가득 찼을 때 `CallerRunsPolicy`를 쓰면 호출 스레드가 직접 작업을 실행하며 자연스러운 역압(Backpressure) 효과를 낼 수 있습니다.',
        ],
      },
    ],
  },
  practiceMissions: [
    {
      id: 'mission-java-completablefuture-combine',
      title: 'CompletableFuture 병렬 조합(thenCombine) & exceptionally 예외 폴백 구현',
      difficulty: 'intermediate',
      description:
        '`calculateCheckoutDiscount`가 두 비동기 Future(`tierBonusFuture`, `couponFuture`) 중 어느 쪽에서 예외가 발생하더라도 `exceptionally`로 `0`을 복구한 뒤 `.thenCombine(..., Integer::sum).join()`으로 합산하도록 구현하고, `main`에서 `ExecutorService`가 누수 없이 `shutdown()`되도록 완성하세요.',
      starterCode: `import java.util.concurrent.CompletableFuture;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class Main {
    // TODO 1: 각 Future에 exceptionally(ex -> 0) 폴백을 적용하고, thenCombine으로 합산 결과를 반환하세요.
    public static int calculateCheckoutDiscount(
            CompletableFuture<Integer> tierBonusFuture,
            CompletableFuture<Integer> couponFuture) {
        // 현재는 폴백 없이 join()만 호출해 couponFail 시 CompletionException이 발생합니다.
        return tierBonusFuture.join() + couponFuture.join();
    }

    public static void main(String[] args) {
        ExecutorService pool = Executors.newFixedThreadPool(2);
        // TODO 2: try-finally 블록으로 pool.shutdown()을 보장하세요.
        var tierOk = CompletableFuture.supplyAsync(() -> 500, pool);
        var couponFail = CompletableFuture.<Integer>supplyAsync(() -> {
            throw new IllegalStateException("coupon timeout");
        }, pool);

        int totalDiscount = calculateCheckoutDiscount(tierOk, couponFail);
        System.out.println("totalDiscount=" + totalDiscount);
    }
}`,
      testCases: [
        {
          id: 'tc-u8-cf-fallback',
          name: '부분 실패 시 exceptionally(0) 폴백 및 병렬 합산',
          input: 'tierOk(500) + couponFail(IllegalStateException)',
          expectedOutput: 'totalDiscount=500',
          scenario: '쿠폰 조회가 실패해도 예외로 중단되지 않고 0원으로 복구되어 총 할인액 500을 반환해야 합니다.',
        },
        {
          id: 'tc-u8-pool-shutdown',
          name: 'ExecutorService 안전 종료 보장',
          input: 'finally { pool.shutdown(); }',
          expectedOutput: 'JVM 프로세스 정상 종료',
          scenario: '작업 완료나 예외 여부와 무관하게 비데몬 스레드 풀이 닫혀야 합니다.',
        },
      ],
      validationRules: [
        {
          id: 'rule-u8-exceptionally',
          label: 'CompletableFuture.exceptionally() 예외 폴백 적용',
          pattern: '\\.exceptionally\\s*\\(',
          feedback: '각 `CompletableFuture` 체인에 `.exceptionally(ex -> 0)`을 연결해 부분 실패 시 기본값 `0`으로 복구하세요.',
        },
        {
          id: 'rule-u8-thencombine',
          label: 'thenCombine()을 이용한 논블로킹 두 Future 결과 병합',
          pattern: '\\.thenCombine\\s*\\([\\s\\S]*?(?:Integer::sum|\\+)[\\s\\S]*?\\.join\\s*\\(',
          feedback: '두 Future를 `.thenCombine(..., Integer::sum).join()`으로 결합하세요.',
        },
        {
          id: 'rule-u8-finally-shutdown',
          label: 'finally 블록에서 pool.shutdown() 호출 보장',
          pattern: 'finally\\s*\\{[\\s\\S]*?pool\\.shutdown\\s*\\(\\s*\\)',
          feedback: '`main`에서 `try { ... } finally { pool.shutdown(); }`로 스레드 풀을 반드시 종료하세요.',
        },
      ],
      solutionCode: `import java.util.concurrent.CompletableFuture;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class Main {
    public static int calculateCheckoutDiscount(
            CompletableFuture<Integer> tierBonusFuture,
            CompletableFuture<Integer> couponFuture) {
        CompletableFuture<Integer> safeTier = tierBonusFuture
                .exceptionally(ex -> 0);
        CompletableFuture<Integer> safeCoupon = couponFuture
                .exceptionally(ex -> 0);

        return safeTier.thenCombine(safeCoupon, Integer::sum).join();
    }

    public static void main(String[] args) {
        ExecutorService pool = Executors.newFixedThreadPool(2);
        try {
            var tierOk = CompletableFuture.supplyAsync(() -> 500, pool);
            var couponFail = CompletableFuture.<Integer>supplyAsync(() -> {
                throw new IllegalStateException("coupon timeout");
            }, pool);

            int totalDiscount = calculateCheckoutDiscount(tierOk, couponFail);
            System.out.println("totalDiscount=" + totalDiscount);
        } finally {
            pool.shutdown();
        }
    }
}`,
      solutionExplanation:
        '각 비동기 단계에 `.exceptionally(ex -> 0)`을 부착해 부분 장애가 전체 체크아웃 실패(`CompletionException`)로 전파되지 않도록 격리했고, `.thenCombine(safeCoupon, Integer::sum)`으로 두 작업이 완료되는 즉시 논블로킹 병합했습니다. `try-finally`의 `pool.shutdown()`은 비데몬 스레드 누수와 JVM 미종료를 방지합니다.',
    },
  ],
};
