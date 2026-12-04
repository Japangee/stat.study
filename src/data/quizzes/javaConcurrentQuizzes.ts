import type { QuizQuestion } from '@/types/content';

export const javaConcurrentQuizzes: QuizQuestion[] = [
  {
    id: 'q-jca-01',
    topicId: 'java-concurrent-async',
    subject: 'java',
    type: 'theory',
    difficulty: 'intermediate',
    question:
      '`ExecutorService` 팩토리 메서드(`Executors`)와 `ThreadPoolExecutor` 설정 시 실무에서 주의해야 할 점으로 옳은 것은?',
    options: [
      '`Executors.newFixedThreadPool(10)`은 작업 큐 크기를 기본 100개로 제한하므로 메모리 안전하다.',
      '`Executors.newCachedThreadPool()`은 최대 스레드 수를 CPU 코어 수로 제한한다.',
      '`newFixedThreadPool`은 무제한 `LinkedBlockingQueue`로 인한 OOM 위험이 있고, `newCachedThreadPool`은 스레드 상한(`Integer.MAX_VALUE`)으로 인한 스레드 폭증 위험이 있으므로 Bounded Queue를 둔 `ThreadPoolExecutor`와 `shutdown()` 종료가 안전하다.',
      '`ExecutorService`의 워커 스레드는 모두 데몬(Daemon) 스레드이므로 `shutdown()`을 부르지 않아도 `main` 종료 즉시 JVM이 꺼진다.',
      '`shutdownNow()`는 현재 대기 중인 작업까지 모두 끝날 때까지 블로킹하며 기다린다.',
    ],
    correctIndex: 2,
    explanation:
      '`newFixedThreadPool`은 대기 큐 용량이 무제한(`Integer.MAX_VALUE`)이고 `newCachedThreadPool`은 최대 스레드 수가 무제한이라 부하 급증 시 장애가 납니다. 직접 `ThreadPoolExecutor`에 유계 큐(`ArrayBlockingQueue`)와 `RejectedExecutionHandler`를 설정하고 종료 시 `shutdown()`을 호출해야 합니다.',
    optionExplanations: [
      '오답: `newFixedThreadPool`은 내부적으로 용량 제한이 없는 `new LinkedBlockingQueue<>()`를 사용합니다.',
      '오답: `newCachedThreadPool`은 유휴 스레드가 없으면 `Integer.MAX_VALUE`까지 스레드를 계속 생성합니다.',
      '정답: 두 기본 팩토리의 OOM/스레드 폭증 위험과 `ThreadPoolExecutor` 유계 설정 및 `shutdown()` 필요성을 정확히 설명합니다.',
      '오답: 기본 `ThreadFactory`가 만드는 풀 워커는 비데몬(Non-daemon) 스레드이므로 `shutdown()`을 안 부르면 JVM 프로세스가 종료되지 않고 살아 있습니다.',
      '오답: 실행 중인 스레드를 방해하지 않고 대기 작업까지 모두 마친 뒤 닫는 것은 `shutdown()`이며, `shutdownNow()`는 실행 중 스레드에 `interrupt()`를 걸고 미실행 큐 작업을 반환합니다.',
    ],
  },
  {
    id: 'q-jca-02',
    topicId: 'java-concurrent-async',
    subject: 'java',
    type: 'theory',
    difficulty: 'basic',
    question:
      'Java 8+ `ConcurrentHashMap`의 동시성 제어 메커니즘과 사용 규칙으로 옳은 것은?',
    options: [
      '모든 `get()` 조회 호출마다 맵 전체에 락을 걸어 읽기 스레드도 한 번에 하나씩만 통과시킨다.',
      '빈 버킷 삽입에는 CAS를, 해시 충돌 버킷 노드 갱신에는 해당 버킷 헤드 `synchronized` 락을 사용해 높은 동시성을 제공하며, `null` 키와 `null` 값은 모두 `NullPointerException`으로 금지된다.',
      '`if (!map.containsKey(k)) map.put(k, v);` 구문은 `ConcurrentHashMap`이 자동으로 두 줄을 묶어 원자적으로 실행해 준다.',
      '`Collections.synchronizedMap(new HashMap<>())`과 내부 락 단위와 처리량이 완전히 같다.',
      '`ConcurrentHashMap`은 `null` 키만 금지하고 `null` 값은 자유롭게 저장할 수 있다.',
    ],
    correctIndex: 1,
    explanation:
      'Java 8+ `ConcurrentHashMap`은 세그먼트 락 대신 빈 슬롯 CAS + 버킷 헤드 단위 `synchronized`를 쓰고 읽기(`get`)는 거의 Lock-free로 동작합니다. 동시성 환경에서의 부재/null 모호성을 없애기 위해 `null` 키와 값을 모두 금지하며, 원자적 조건부 삽입에는 `computeIfAbsent`나 `putIfAbsent`를 써야 합니다.',
    optionExplanations: [
      '오답: `get()`은 `volatile` 노드 참조를 읽어 락 없이 동시 조회가 가능합니다.',
      '정답: CAS + 버킷 단위 `synchronized` 구조와 `null` 키/값 금지 규칙이 정확합니다.',
      '오답: `containsKey`와 `put`은 서로 다른 두 메서드의 연속 호출이므로 경쟁 조건(Check-Then-Act)이 발생합니다. `computeIfAbsent`나 `putIfAbsent`를 사용해야 합니다.',
      '오답: `synchronizedMap`은 맵 인스턴스 전체에 단일 `mutex` 락을 거므로 읽기/쓰기 경합 시 훨씬 느립니다.',
      '오답: `ConcurrentHashMap`은 `null` 키와 `null` 값 **둘 다** 허용하지 않고 `NullPointerException`을 던집니다.',
    ],
  },
  {
    id: 'q-jca-03',
    topicId: 'java-concurrent-async',
    subject: 'java',
    type: 'theory',
    difficulty: 'intermediate',
    question:
      '기존 `Future<V>` 대비 `CompletableFuture<T>`가 해결한 한계와 `supplyAsync` Executor 지정 원칙으로 옳은 것은?',
    options: [
      '`Future.get()`은 결과를 논블로킹 콜백으로 전달하지만 `CompletableFuture`는 항상 스레드를 블로킹한다.',
      '`CompletableFuture`는 `thenApply`·`thenCompose`·`thenCombine`으로 논블로킹 파이프라인 조합과 예외 복구가 가능하며, 블로킹 I/O 작업 시 공용 `ForkJoinPool.commonPool()` 고갈을 막기 위해 전용 `Executor`를 두 번째 인자로 전달해야 한다.',
      '`CompletableFuture.supplyAsync(task)`는 풀을 지정하지 않아도 매번 새 전용 스레드를 만들어 실행하므로 I/O 작업에 무제한 써도 안전하다.',
      '`CompletableFuture.get()`과 `.join()`은 둘 다 Checked Exception만 던진다.',
      '`CompletableFuture.allOf(f1, f2)`는 자동으로 `List<Result>`를 수집해 반환한다.',
    ],
    correctIndex: 1,
    explanation:
      '`Future`는 `.get()` 블로킹과 수동 조합 한계가 있었던 반면 `CompletableFuture`는 선언형 체이닝과 예외 복구를 지원합니다. 단 `Executor`를 생략한 `supplyAsync`는 전역 `ForkJoinPool.commonPool()`을 쓰므로 블로킹 I/O 작업에는 반드시 전용 I/O 스레드 풀을 넘겨야 합니다.',
    optionExplanations: [
      '오답: 설명이 반대입니다. `Future.get()`이 블로킹 호출이고 `CompletableFuture`가 논블로킹 콜백 조합을 지원합니다.',
      '정답: 파이프라인 조합/복구 장점과 `commonPool()` 고갈 방지를 위한 전용 `Executor` 지정 원칙이 모두 정확합니다.',
      '오답: `Executor`를 생략하면 전역 `ForkJoinPool.commonPool()`을 공유하므로 I/O 블로킹 시 전체 시스템 병렬 작업이 멈출 수 있습니다.',
      '오답: `get()`은 Checked(`InterruptedException`, `ExecutionException`), `join()`은 Unchecked(`CompletionException`)를 던집니다.',
      '오답: `allOf`의 반환 타입은 `CompletableFuture<Void>`이므로 완료 후 각 `Future`에서 `.join()`으로 값을 모아야 합니다.',
    ],
  },
  {
    id: 'q-jca-04',
    topicId: 'java-concurrent-async',
    subject: 'java',
    type: 'theory',
    difficulty: 'intermediate',
    question:
      '`CompletableFuture`의 `thenApply`, `thenCompose`, `thenCombine` 선택 기준으로 옳은 것은?',
    options: [
      '앞선 비동기 결과 ID로 또 다른 `CompletableFuture<Order>`를 호출할 때는 `thenApply`를 써야 중첩 없이 평탄화된다.',
      '독립적으로 이미 실행 중인 두 비동기 결과(`userFuture`, `couponFuture`)를 모을 때는 `thenCompose`를 쓴다.',
      '단순 값 동기 변환(`T -> U`)에는 `thenApply`, 의존적 비동기 체이닝(`T -> CompletableFuture<U>`)에는 `thenCompose`, 독립적인 두 Future 결과 병합에는 `thenCombine`을 사용한다.',
      '`thenCompose`는 예외 복구 전용 메서드이고 `thenCombine`은 동기 변환 전용 메서드이다.',
      '`thenApplyAsync`는 앞선 단계와 무조건 동일한 스레드에서만 실행된다.',
    ],
    correctIndex: 2,
    explanation:
      '`thenApply`는 Stream `map`(1:1 값 변환), `thenCompose`는 Stream `flatMap`(`CompletableFuture` 중첩 제거 연쇄), `thenCombine`은 두 독립 비동기 작업의 결과를 `BiFunction`으로 합칠 때 사용합니다.',
    optionExplanations: [
      '오답: `thenApply`에 `CompletableFuture<Order>` 반환 함수를 넘기면 `CompletableFuture<CompletableFuture<Order>>`로 중첩되므로 `thenCompose`를 써야 합니다.',
      '오답: 독립적인 두 `CompletableFuture` 병합에는 `thenCombine`을 사용합니다.',
      '정답: `thenApply`(값 변환), `thenCompose`(순차 비동기 평탄화), `thenCombine`(병렬 2개 결합) 구분이 정확합니다.',
      '오답: 예외 복구 전용 메서드는 `exceptionally`와 `handle`입니다.',
      '오답: `Async`가 붙은 메서드는 지정 `Executor`(또는 `commonPool`)에 새 비동기 작업으로 다시 스케줄링됩니다.',
    ],
  },
  {
    id: 'q-jca-05',
    topicId: 'java-concurrent-async',
    subject: 'java',
    type: 'theory',
    difficulty: 'basic',
    question:
      '`CompletableFuture`의 예외 처리 메서드 `exceptionally`, `handle`, `whenComplete`의 차이로 옳은 것은?',
    options: [
      '`exceptionally`는 작업이 성공했을 때도 항상 호출되어 결과를 덮어쓴다.',
      '`exceptionally(ex -> fallback)`은 예외가 발생한 경우에만 대체값으로 복구하고, `handle((val, ex) -> ...)`는 성공/실패 모두를 받아 새 값을 반환한다.',
      '`whenComplete`는 예외 발생 시 자동으로 예외를 복구해 정상값으로 바꿔준다.',
      '예외 처리 메서드 없이 비동기 단계에서 `RuntimeException`이 발생하면 `.join()` 호출 시 아무 예외도 나지 않고 `null`이 반환된다.',
      '`handle` 내부에서는 예외 `ex` 파라미터가 항상 `null`이 아니다.',
    ],
    correctIndex: 1,
    explanation:
      '`exceptionally`는 오류 시에만 대체값을 반환해 복구하고, `handle`은 `(정상결과, 예외)` 쌍을 받아 성공·실패 모두를 새 결과로 변환합니다. `whenComplete`는 결과/예외를 관찰(로깅)만 할 뿐 예외를 삼키거나 복구하지 않고 그대로 전파합니다.',
    optionExplanations: [
      '오답: `exceptionally`는 정상 완료 시 건너뛰며 예외가 발생했을 때만 실행됩니다.',
      '정답: 오류 전용 복구(`exceptionally`)와 성공/실패 통합 변환(`handle`)의 차이를 정확히 설명합니다.',
      '오답: `whenComplete`는 부수효과(로깅 등) 용도이며 예외가 발생했다면 그 예외를 다음 단계로 그대로 전파합니다.',
      '오답: 미복구 예외가 있는 상태에서 `.join()`을 호출하면 `CompletionException`이 던져집니다.',
      '오답: 앞 단계가 정상 성공했다면 `handle((val, ex) -> ...)`에서 `ex`는 `null`이고 `val`에 결과가 들어옵니다.',
    ],
  },
  {
    id: 'q-jca-06',
    topicId: 'java-concurrent-async',
    subject: 'java',
    type: 'theory',
    difficulty: 'intermediate',
    question:
      '`ConcurrentHashMap.computeIfAbsent(key, mappingFn)` 사용 시 주의사항으로 옳은 것은?',
    options: [
      '`mappingFn` 람다 내부에서 같은 `ConcurrentHashMap`의 다른 키까지 재귀적으로 `put()`/`computeIfAbsent()`하면 해시 버킷 락으로 데드락 또는 `IllegalStateException`이 발생할 수 있다.',
      '`computeIfAbsent`는 키가 이미 존재해도 매번 `mappingFn`을 실행한 뒤 버린다.',
      '`computeIfAbsent`의 `mappingFn`이 `null`을 반환하면 맵에 `(key, null)` 엔트리가 저장된다.',
      '`ConcurrentHashMap`에서는 `computeIfAbsent`보다 `if (map.get(k) == null) map.put(k, ...)`가 더 안전하다.',
      '`computeIfAbsent`는 단일 스레드 전용 메서드이므로 멀티스레드에서는 락 보호를 하지 않는다.',
    ],
    correctIndex: 0,
    explanation:
      '`computeIfAbsent`는 해당 키의 버킷을 잠근 상태에서 `mappingFn`을 원자적으로 실행합니다. 이때 람다 안에서 동일 `ConcurrentHashMap`의 다른 키를 수정하면 다른 버킷 락과 꼬여 데드락 또는 재귀 수정 예외(`IllegalStateException`)가 날 수 있으므로 람다는 순수 계산만 수행해야 합니다.',
    optionExplanations: [
      '정답: 버킷 락 점유 중 동일 맵 재귀 수정 금지 규약은 실무에서 매우 중요한 주의사항입니다.',
      '오답: 키가 이미 존재하면 `mappingFn`을 실행하지 않고 기존 값을 즉시 반환합니다.',
      '오답: `ConcurrentHashMap`은 `null` 값을 허용하지 않으므로 `mappingFn`이 `null`을 반환하면 아무 엔트리도 삽입하지 않고 `null`을 반환합니다.',
      '오답: `get` 후 `put`은 check-then-act 경쟁 조건이 발생하며, `computeIfAbsent`가 원자적으로 안전합니다.',
      '오답: `computeIfAbsent` 자체가 멀티스레드 환경의 원자적 조건부 초기화를 위해 설계된 동기화 메서드입니다.',
    ],
  },
  {
    id: 'q-jca-07',
    topicId: 'java-concurrent-async',
    subject: 'java',
    type: 'output-interpretation',
    difficulty: 'intermediate',
    question:
      '다음 Java 비동기 파이프라인 코드를 실행했을 때 최종 출력 결과로 옳은 것은?',
    codeSnippet: `CompletableFuture<Integer> base = CompletableFuture.supplyAsync(() -> 200);

CompletableFuture<Integer> bonus = CompletableFuture
        .<Integer>supplyAsync(() -> {
            throw new IllegalStateException("timeout");
        })
        .exceptionally(ex -> 50);

CompletableFuture<Integer> pipeline = base
        .thenCombine(bonus, Integer::sum)
        .thenApply(total -> total * 2);

System.out.println("result=" + pipeline.join());`,
    options: [
      '`result=400`',
      '`result=500`',
      '`CompletionException`이 발생하며 종료된다.',
      '`result=250`',
      '`result=100`',
    ],
    correctIndex: 1,
    explanation:
      '`base`는 `200`으로 완료되고, `bonus`는 예외 발생 후 `.exceptionally(ex -> 50)`에 의해 `50`으로 복구됩니다. 두 결과를 `thenCombine(bonus, Integer::sum)`으로 합산해 `250`이 되고, 이어지는 `thenApply(total -> total * 2)`가 `500`으로 변환하므로 `result=500`이 출력됩니다.',
    optionExplanations: [
      '오답: `bonus`의 `exceptionally`가 `0`이 아니라 `50`을 반환하므로 `(200 + 50) * 2 = 500`입니다.',
      '정답: 예외 복구(`50`), 병렬 결합(`200 + 50 = 250`), 후속 변환(`250 * 2 = 500`) 순서로 `result=500`이 출력됩니다.',
      '오답: `bonus`의 예외는 `.exceptionally(ex -> 50)`에서 이미 복구되었으므로 `join()` 시 예외가 던져지지 않습니다.',
      '오답: 합산 `250` 이후 `.thenApply(total -> total * 2)` 변환이 한 번 더 적용됩니다.',
      '오답: `base`의 `200`이 정상 합산됩니다.',
    ],
  },
  {
    id: 'q-jca-08',
    topicId: 'java-concurrent-async',
    subject: 'java',
    type: 'output-interpretation',
    difficulty: 'basic',
    question:
      '다음 `ExecutorService` & `ConcurrentHashMap` 장애 예방표를 해석한 설명으로 **옳지 않은 것**은?',
    resultTable: {
      id: 'q-jca-risk-trace-table',
      title: '동시성 유틸리티 잠재 장애 및 대안 요약표',
      sourceLibrary: 'java-concurrent',
      columns: ['패턴 / 설정', '잠재 장애 원인', '안전한 대안'],
      rows: [
        ['Executors.newFixedThreadPool(N)', '무제한 LinkedBlockingQueue OOM', 'ThreadPoolExecutor + 유계 큐'],
        ['Executors.newCachedThreadPool()', '스레드 수 무제한 폭증', '최대 스레드 상한 + 거부 정책'],
        ['supplyAsync(ioTask) 풀 생략', 'commonPool() 블로킹 고갈', '전용 I/O ExecutorService 지정'],
        ['CHM if(!containsKey) put', 'Check-Then-Act 경쟁 덮어쓰기', 'computeIfAbsent / merge 원자 호출'],
      ],
      interpretationPoints: [
        '공용 풀 블로킹 격리와 유계(Bounded) 큐 설정이 대용량 서버 안정성의 핵심입니다.',
      ],
    },
    options: [
      '첫 번째 행에서 `newFixedThreadPool`이 위험한 이유는 스레드 수는 고정되어도 대기 작업 큐 용량이 무제한이기 때문이다.',
      '세 번째 행에서 블로킹 HTTP 호출을 `supplyAsync`에 넣을 때는 별도 `Executor`를 2번째 인자로 넘겨야 `commonPool()` 고갈을 막는다.',
      '네 번째 행의 `ConcurrentHashMap`에서는 `computeIfAbsent`나 `merge`를 쓰면 동시 초기화 덮어쓰기를 방지할 수 있다.',
      '두 번째 행의 `newCachedThreadPool()`은 유휴 스레드를 재사용하되 최대 상한이 없어 요청 폭주 시 OS 스레드가 과도하게 생성될 수 있다.',
      '세 번째 행과 같이 `commonPool()`이 고갈되어도 `parallelStream()`이나 다른 비동기 작업의 성능에는 전혀 영향을 주지 않는다.',
    ],
    correctIndex: 4,
    explanation:
      '`CompletableFuture`의 기본 풀과 `parallelStream()`은 모두 JVM 전역의 동일한 `ForkJoinPool.commonPool()`을 공유하므로, 한쪽에서 블로킹 I/O로 스레드를 점유하면 다른 CPU 병렬 작업까지 함께 멈추거나 극심하게 지연됩니다.',
    optionExplanations: [
      '오답(옳은 설명): 처리량보다 유입 속도가 빠르면 `LinkedBlockingQueue`에 태스크가 끝없이 쌓여 OOM이 납니다.',
      '오답(옳은 설명): 전용 I/O 풀을 분리해야 공용 연산 풀 보호가 가능합니다.',
      '오답(옳은 설명): `computeIfAbsent`와 `merge`는 버킷 단위 락으로 원자적 초기화를 보장합니다.',
      '오답(옳은 설명): `SynchronousQueue` + `maximumPoolSize = Integer.MAX_VALUE` 설정 때문에 스레드 폭증 위험이 있습니다.',
      '정답(옳지 않은 설명): 공용 `ForkJoinPool.commonPool()`은 JVM 전역 자원이라 `parallelStream()`과 다른 기본 `CompletableFuture`까지 모두 영향을 받습니다.',
    ],
  },
];
