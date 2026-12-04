import type { QuizQuestion } from '@/types/content';

export const javaJvmQuizzes: QuizQuestion[] = [
  {
    id: 'q-jjvm-01',
    topicId: 'java-jvm-gc',
    subject: 'java',
    type: 'theory',
    difficulty: 'basic',
    question:
      'JVM ClassLoader의 부모 위임 모델(Parents Delegation Model)과 클래스 초기화 단계에 대한 설명으로 옳은 것은?',
    options: [
      'Application ClassLoader가 가장 먼저 클래스 로딩을 시도하고 실패했을 때만 Bootstrap ClassLoader로 넘긴다.',
      '클래스 로딩 시 `Application -> Platform -> Bootstrap` 순서로 상위 클래스로더에게 먼저 로딩을 위임하므로, 사용자가 `java.lang.String`을 새로 정의해도 코어 클래스를 대체할 수 없다.',
      'Linking의 Prepare 단계에서 개발자가 작성한 `static int x = 42;`의 `42`가 즉시 대입된다.',
      '`String.class.getClassLoader()`를 호출하면 `AppClassLoader` 인스턴스가 반환된다.',
      '클래스 파일 바이트코드 유효성 검사(Verify)는 모든 인스턴스 메서드 호출 시마다 매번 실행된다.',
    ],
    correctIndex: 1,
    explanation:
      '부모 위임 모델은 하위 로더가 상위 로더에게 먼저 로딩을 위임하여 핵심 Java API(`java.lang.*` 등)가 Bootstrap ClassLoader에서 유일하게 로딩되도록 보호합니다. `Prepare` 단계에서는 `static` 필드가 기본값(`0`/`null`)으로 할당되고, `Initialization` 단계에서 실제 값 `42`와 `static {}` 블록이 실행됩니다.',
    optionExplanations: [
      '오답: 하위에서 상위로 위임한 뒤(Bootstrap까지 올라간 뒤) 상위가 못 찾을 때만 하위가 로딩을 시도합니다.',
      '정답: 부모 위임 모델을 통해 코어 클래스 위조 방지와 일관된 타입 공간 보장이 이루어집니다.',
      '오답: `Prepare` 단계에서는 기본값(`0`)만 할당되며 실제 대입(`42`)과 `static {}` 실행은 `Initialization` 단계에서 일어납니다.',
      '오답: `java.lang.String`은 네이티브 C++로 구현된 Bootstrap ClassLoader가 로딩하므로 `getClassLoader()`는 `null`을 반환합니다.',
      '오답: 바이트코드 검증(`Verify`)은 Linking 단계 중 클래스당 1회 수행됩니다.',
    ],
  },
  {
    id: 'q-jjvm-02',
    topicId: 'java-jvm-gc',
    subject: 'java',
    type: 'theory',
    difficulty: 'intermediate',
    question:
      'JVM Runtime Data Areas 중 **Heap**, **Metaspace(Java 8+)**, **JVM Stack**에 대한 설명으로 옳은 것은?',
    options: [
      'Java 8 이후 Metaspace는 Heap 내부의 Old Generation에 통합되어 `-Xmx` 크기 안에 포함된다.',
      'JVM Stack은 모든 스레드가 공유하는 영역이므로 한 스레드의 재귀 호출이 깊어지면 다른 스레드 Stack까지 함께 `StackOverflowError`가 발생한다.',
      'Heap과 Metaspace(OS Native Memory 사용)는 모든 스레드가 공유하고, JVM Stack·PC Register·Native Method Stack은 스레드별로 독립 생성된다.',
      '무한 재귀 호출로 인해 메서드가 끝없이 중첩되면 `OutOfMemoryError: Java heap space`가 먼저 발생한다.',
      '동적 프록시나 리플렉션 클래스 로딩이 무한히 누적되어 발생하는 오류는 `OutOfMemoryError: Java heap space`이다.',
    ],
    correctIndex: 2,
    explanation:
      'Heap과 Metaspace는 스레드 공유 영역이고, Stack/PC Register/Native Method Stack은 스레드 전용 영역입니다. Java 8+ Metaspace는 PermGen을 대체해 OS 네이티브 메모리에 위치하므로 `-Xmx`와 별개로 증가하며, 재귀 깊이 초과는 `StackOverflowError`를 유발합니다.',
    optionExplanations: [
      '오답: Metaspace는 Java Heap 바깥의 OS Native Memory 영역에 위치합니다.',
      '오답: JVM Stack은 스레드마다 독립적으로 할당되므로 한 스레드의 재귀 오류는 해당 스레드 스택에만 발생합니다.',
      '정답: 스레드 공유(Heap, Metaspace) vs 스레드 전용(Stack, PC Register) 구분 및 Metaspace의 Native Memory 사용이 모두 정확합니다.',
      '오답: 무한 재귀 호출은 Stack Frame을 소진하므로 `StackOverflowError`가 발생합니다.',
      '오답: 클래스 메타데이터가 무한 누적되면 `OutOfMemoryError: Metaspace`가 발생합니다.',
    ],
  },
  {
    id: 'q-jjvm-03',
    topicId: 'java-jvm-gc',
    subject: 'java',
    type: 'theory',
    difficulty: 'intermediate',
    question:
      'JVM 가비지 컬렉션(GC)의 Reachability 판별, GC Root, 그리고 `System.gc()`에 대한 설명으로 옳은 것은?',
    options: [
      '더 이상 코드에서 쓰지 않는 객체라도 `static Map`에 계속 들어 있으면 GC Root로부터 Reachable 상태가 되어 영원히 수거되지 않는다.',
      '객체 A와 객체 B가 서로만 참조하고 외부 GC Root에서는 끊어진 순환 참조 상태면 JVM Tracing GC는 이를 절대 수거하지 못한다.',
      '코드에 `System.gc()`를 주기적으로 호출하면 애플리케이션 멈춤(STW) 없이 백그라운드에서 즉시 모든 객체가 회수됨을 100% 보장한다.',
      'Young Generation(Eden/Survivor)에서 발생하는 Minor GC는 Old Generation을 수집하는 Major/Full GC보다 항상 훨씬 오래 걸린다.',
      'Java에서는 GC가 동작하므로 `InputStream`이나 `ThreadLocal`을 닫지 않아도 메모리 누수가 절대 발생하지 않는다.',
    ],
    correctIndex: 0,
    explanation:
      'JVM의 Tracing GC는 GC Root(Stack 지역변수, `static` 변수, 활성 스레드, JNI)로부터 도달 가능성(Reachability)을 탐색하므로 외부와 단절된 순환 참조는 정상 수거하지만, `static` 컬렉션에 남아 있는 객체는 계속 Reachable로 남아 메모리 누수를 일으킵니다.',
    optionExplanations: [
      '정답: `static` 변수는 대표적인 GC Root이므로 그 컬렉션에서 제거하지 않은 객체는 OOM이 날 때까지 수거되지 않습니다.',
      '오답: 단순 참조 카운팅과 달리 JVM Tracing GC는 GC Root에서의 도달 가능성만 검사하므로 고립된 순환 참조는 안전하게 수거합니다.',
      '오답: `System.gc()`는 JVM에 대한 권고일 뿐 보장이 아니며 대부분 Full GC Stop-The-World를 유발해 지연을 초래합니다.',
      '오답: 약한 세대별 가설에 따라 Young 영역은 크기가 작고 대부분 죽은 객체라 Minor GC가 훨씬 빠릅니다.',
      '오답: 리소스 핸들이나 `ThreadLocalMap` 참조는 `close()`/`remove()` 누락 시 누수 원인이 됩니다.',
    ],
  },
  {
    id: 'q-jjvm-04',
    topicId: 'java-jvm-gc',
    subject: 'java',
    type: 'theory',
    difficulty: 'intermediate',
    question:
      'Java 17 기본 GC인 **G1GC**와 초저지연 **ZGC**의 핵심 동작 원리 비교로 옳은 것은?',
    options: [
      'G1GC는 전체 힙을 1개의 거대한 Young과 1개의 Old 연속 메모리로 고정 분할한다.',
      'ZGC는 Colored Pointers와 Load Barrier를 사용해 마킹·재배치를 거의 모두 애플리케이션 스레드와 동시(Concurrent) 처리함으로써 대용량 힙에서도 STW를 수 ms 이하로 유지한다.',
      'G1GC는 예측 일시정지 목표(`-XX:MaxGCPauseMillis`)를 전혀 지원하지 않는다.',
      'Parallel GC는 STW 일시정지 시간을 최소화하는 데 특화되어 있어 초저지연 결제 API에 가장 적합하다.',
      'ZGC는 1GB 이하의 소형 힙에서만 동작하고 16GB 이상 대용량 힙에서는 사용할 수 없다.',
    ],
    correctIndex: 1,
    explanation:
      'G1GC는 힙을 다수의 작은 Region으로 쪼개 회수 효율이 높은 영역부터 선택 수집하며 목표 STW 시간(`-XX:MaxGCPauseMillis`)을 맞춥니다. ZGC는 Colored Pointers와 Load Barrier로 참조 재배치 중에도 애플리케이션을 거의 멈추지 않고 초저지연을 달성합니다.',
    optionExplanations: [
      '오답: G1GC는 연속 고정 세대 대신 수천 개의 동일 크기 Region으로 동적 매핑합니다.',
      '정답: ZGC의 Colored Pointers + Load Barrier 기반 동시 처리와 힙 크기 무관 초저지연 특성을 정확히 설명합니다.',
      '오답: G1GC의 핵심 튜닝 파라미터 자체가 `-XX:MaxGCPauseMillis`입니다.',
      '오답: Parallel GC는 처리량(Throughput) 극대화가 목적이라 긴 STW가 발생할 수 있습니다.',
      '오답: ZGC는 오히려 수십~수백 GB 이상의 대용량 힙에서 STW 시간 증가 없이 초저지연을 유지하는 데 강점이 있습니다.',
    ],
  },
  {
    id: 'q-jjvm-05',
    topicId: 'java-jvm-gc',
    subject: 'java',
    type: 'theory',
    difficulty: 'intermediate',
    question:
      '`WeakHashMap`을 이용해 메모리 누수를 방지하려 할 때 반드시 피해야 하는 잘못된 사용법은?',
    options: [
      '매 요청마다 `new SessionKey(id)`로 생성한 독립 키 객체를 넣고, 요청 완료 후 외부에서 키 참조를 버린다.',
      '메타데이터 값(`Value`)에 원시 문자열이나 독립 DTO만 저장해 키 객체를 역참조하지 않도록 유지한다.',
      '키로 `"SESSION_TEMP"` 같은 문자열 리터럴을 사용하거나, Value 객체 내부 필드에 Key 객체를 강참조로 저장한다.',
      '멀티스레드 접근 시 `Collections.synchronizedMap(new WeakHashMap<>())`로 감싼다.',
      '키의 수명 주기가 끝났을 때 자동 회수되도록 강참조 목록에서 키를 제거한다.',
    ],
    correctIndex: 2,
    explanation:
      '문자열 리터럴은 String Pool이 강하게 붙들고 있고, Value가 Key를 강참조하면 `WeakHashMap` 내부 Entry 테이블이 Value를 강참조하므로 Key에 대한 강참조가 영원히 끊기지 않아 GC가 수거하지 못합니다.',
    optionExplanations: [
      '오답(올바른 사용): 독립 키 객체의 외부 강참조가 사라지면 다음 GC 시 엔트리가 자동 회수됩니다.',
      '오답(올바른 사용): Value가 Key를 참조하지 않아야 약한 참조 해제가 정상 작동합니다.',
      '정답(피해야 할 함정): String 리터럴은 String Pool 강참조 때문에, Value->Key 참조는 내부 순환 강참조 때문에 엔트리가 절대 수거되지 않습니다.',
      '오답(올바른 사용): `WeakHashMap` 자체는 비동기이므로 멀티스레드 환경에서는 동기화 래핑이 필요합니다.',
      '오답(올바른 사용): 외부 강참조가 모두 없어져야 비로소 `WeakReference`가 회수 대상이 됩니다.',
    ],
  },
  {
    id: 'q-jjvm-06',
    topicId: 'java-jvm-gc',
    subject: 'java',
    type: 'theory',
    difficulty: 'basic',
    question:
      '스레드 풀(`ExecutorService`, Tomcat HTTP 스레드 풀 등) 환경에서 `ThreadLocal` 사용 시 `finally { threadLocal.remove(); }`를 누락하면 발생하는 문제는?',
    options: [
      '컴파일러가 `finally` 블록 없는 `ThreadLocal.set()`을 컴파일 에러로 거부한다.',
      '워커 스레드는 풀로 반납된 뒤 재사용되며 계속 살아 있으므로 `ThreadLocalMap`에 이전 사용자의 값 참조가 남아 메모리 누수와 타 요청 데이터 오염을 일으킨다.',
      '`ThreadLocal` 변수는 메서드 반환 시 JVM Stack 프레임과 함께 자동으로 `null`로 초기화된다.',
      '`ThreadLocal`은 모든 스레드가 하나의 값을 공유하는 전역 변수이므로 `remove()`를 부르면 다른 스레드 값까지 삭제된다.',
      '`ThreadLocal` 내부 엔트리의 값(Value)까지 `WeakReference`이므로 명시적 `remove()` 없이도 즉시 수거된다.',
    ],
    correctIndex: 1,
    explanation:
      '`ThreadLocalMap`의 Key(ThreadLocal 자체)만 `WeakReference`이고, **실제 저장된 Value 객체는 강한 참조(Strong Reference)**입니다. 스레드 풀 워커 스레드는 죽지 않고 계속 재사용되므로 `.remove()`를 호출하지 않으면 Value가 계속 남아 누수와 사용자 정보 오염을 유발합니다.',
    optionExplanations: [
      '오답: 컴파일 에러가 나지 않으므로 운영 장애로 이어지기 쉬운 대표적인 실무 함정입니다.',
      '정답: 스레드 풀 워커 재사용으로 인해 이전 요청의 `ThreadLocal` Value가 유지되어 누수와 정보 유출이 발생합니다.',
      '오답: 스레드의 `threadLocals` 필드(`ThreadLocalMap`)가 Heap에 남아 있으므로 메서드 종료 시 자동 삭제되지 않습니다.',
      '오답: `ThreadLocal`은 스레드별 독립 저장소이므로 현재 스레드의 `remove()`는 다른 스레드에 영향을 주지 않습니다.',
      '오답: Key(`ThreadLocal`)만 약한 참조이고 Value는 강참조이므로 정적 `ThreadLocal` 필드에서는 Value가 절대 자동 회수되지 않습니다.',
    ],
  },
  {
    id: 'q-jjvm-07',
    topicId: 'java-jvm-gc',
    subject: 'java',
    type: 'output-interpretation',
    difficulty: 'intermediate',
    question:
      '다음 JVM 메모리/클래스로더 점검 코드를 실행했을 때 출력 결과(`loaderCheck`, `afterTrace`)로 옳은 것은?',
    codeSnippet: `ClassLoader coreLoader = String.class.getClassLoader();
ThreadLocal<String> ctx = new ThreadLocal<>();
ctx.set("req-42");
try {
    // 요청 처리 로직
} finally {
    ctx.remove();
}
System.out.println("coreLoader=" + coreLoader + ",ctx=" + ctx.get());`,
    options: [
      '`coreLoader=AppClassLoader,ctx=req-42`',
      '`coreLoader=null,ctx=null`',
      '`coreLoader=PlatformClassLoader,ctx=null`',
      '`coreLoader=null,ctx=req-42`',
      '`NullPointerException` 발생 (`String.class.getClassLoader()` 호출 불가)',
    ],
    correctIndex: 1,
    explanation:
      '`String.class`는 JVM 네이티브(C++)로 구현된 Bootstrap ClassLoader가 로딩하므로 `getClassLoader()`는 `null`을 반환합니다. 또한 `finally` 블록에서 `ctx.remove()`를 호출했으므로 이후 `ctx.get()` 역시 `null`을 반환합니다.',
    optionExplanations: [
      '오답: `String`은 `AppClassLoader`가 아니라 Bootstrap ClassLoader가 로딩하며 `ctx.remove()`로 값도 제거되었습니다.',
      '정답: Bootstrap ClassLoader 표현(`null`)과 `ThreadLocal.remove()` 정리 결과(`null`)로 `coreLoader=null,ctx=null`이 출력됩니다.',
      '오답: `PlatformClassLoader`는 `java.sql.*` 같은 확장 모듈을 담당하고 `java.lang.String`은 Bootstrap이 담당합니다.',
      '오답: `finally` 블록이 정상 실행되어 `ctx.remove()`가 호출되므로 `ctx.get()`은 `null`입니다.',
      '오답: `Class.getClassLoader()`는 Bootstrap 로딩 클래스에 대해 예외 대신 `null`을 반환하도록 명세되어 있습니다.',
    ],
  },
  {
    id: 'q-jjvm-08',
    topicId: 'java-jvm-gc',
    subject: 'java',
    type: 'output-interpretation',
    difficulty: 'basic',
    question:
      '다음 JVM Runtime Data Areas 및 GC 비교표를 바탕으로 올바른 해석을 고르세요.',
    resultTable: {
      id: 'q-jjvm-areas-trace-table',
      title: 'JVM 영역별 공유 범위 및 OOM 진단 요약표',
      sourceLibrary: 'java-jvm',
      columns: ['영역 이름', '스레드 공유', '저장 대상', '대표 오류'],
      rows: [
        ['JVM Stack', '스레드별 독립', 'Stack Frame (지역변수/호출스택)', 'StackOverflowError'],
        ['Heap', '전체 스레드 공유', '객체, 배열, String Pool', 'OOM: Java heap space'],
        ['Metaspace', '전체 스레드 공유 (Native)', '클래스 메타데이터, 상수 풀', 'OOM: Metaspace'],
      ],
      interpretationPoints: [
        'Metaspace는 Heap 바깥 Native Memory를 사용하므로 -Xmx와 독립적으로 관리됩니다.',
      ],
    },
    options: [
      '`OOM: Metaspace` 장애가 발생했을 때는 `-Xmx` 힙 최대 크기만 늘리면 즉시 해결된다.',
      '무한 재귀 호출로 메서드가 끝없이 호출되면 3번째 행의 `Metaspace`가 고갈되어 `OOM: Metaspace`가 발생한다.',
      '1번째 행의 `JVM Stack`은 스레드마다 독립 생성되므로 한 스레드의 재귀 초과(`StackOverflowError`)는 해당 스레드 스택 한계와 관련되며, 동적 클래스 생성 누수는 3번째 행의 Native Memory 기반 `Metaspace`를 소진한다.',
      '2번째 행의 `Heap`은 스레드별로 하나씩 독립 생성되므로 서로 다른 스레드끼리 객체를 공유할 수 없다.',
      'Java 17에서 `String Pool`은 `Heap`이 아니라 `JVM Stack`에 저장된다.',
    ],
    correctIndex: 2,
    explanation:
      '표에서 보듯 `JVM Stack`은 스레드별 독립 공간이라 재귀 깊이 초과 시 `StackOverflowError`가 발생하고, `Heap`은 객체·배열·String Pool을 전 스레드가 공유하며, `Metaspace`는 OS Native Memory에 클래스 메타데이터를 저장하므로 동적 클래스 로딩 누수 시 `OOM: Metaspace`가 발생합니다.',
    optionExplanations: [
      '오답: `Metaspace`는 Native Memory이므로 `-Xmx`(Heap)가 아니라 `-XX:MaxMetaspaceSize` 및 클래스로더 누수 점검이 필요합니다.',
      '오답: 무한 재귀 호출은 `JVM Stack` 프레임을 소진해 `StackOverflowError`를 유발합니다.',
      '정답: 스레드 독립 스택(`StackOverflowError`)과 Native Memory 기반 `Metaspace` 특성을 표에 맞게 정확히 해석했습니다.',
      '오답: `Heap`은 전체 스레드가 공유하는 영역입니다.',
      '오답: `String Pool`은 Java 7 이후 `Heap` 영역에 저장됩니다.',
    ],
  },
];
