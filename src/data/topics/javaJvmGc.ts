import type { Topic } from '@/types/content';

export const javaJvmGcTopic: Topic = {
  id: 'java-jvm-gc',
  order: 9,
  subject: 'java',
  category: 'java-jvm',
  title: 'JVM 아키텍처와 가비지 컬렉션',
  titleEn: 'JVM Architecture, ClassLoader, Runtime Data Areas, G1GC/ZGC & Memory Leaks',
  summary:
    'ClassLoader 부모 위임 모델과 로딩·링크·초기화, JVM Runtime Data Areas(Heap, Metaspace, Stack), Reachability와 G1GC·ZGC 동작 원리, 그리고 static 컬렉션·ThreadLocal 메모리 누수 해결 패턴을 정리합니다.',
  tags: ['ClassLoader', 'Metaspace', 'G1GC', 'ZGC', 'WeakHashMap·메모리 누수'],
  theory: {
    overview:
      'JVM의 동작 원리를 이해하면 `OutOfMemoryError` 장애 진단과 GC 튜닝의 근거를 확보할 수 있습니다. 클래스 로딩의 부모 위임 모델, Java 8+ Metaspace(Native Memory) 구조, 세대별 가설(Weak Generational Hypothesis)에 기반한 G1GC와 초저지연 ZGC의 차이, 그리고 가비지 컬렉션 환경에서도 발생하는 참조 유지성 메모리 누수 패턴을 살펴봅니다.',
    keyPoints: [
      'JVM ClassLoader는 **부모 위임 모델(Parents Delegation Model)**을 따릅니다: `Application -> Platform -> Bootstrap ClassLoader` 순서로 먼저 로딩을 위임하여, 사용자가 `java.lang.String` 같은 핵심 코어 클래스를 임의로 위조 로딩하지 못하게 보호합니다.',
      '클래스 수명 주기는 **Loading -> Linking(Verify · Prepare · Resolve) -> Initialization** 3단계이며, `Prepare` 단계에서 `static` 변수에 타입 기본값(`0`/`null`)이 할당되고 `Initialization` 단계에서 개발자 초기화 값과 `static {}` 블록이 실행됩니다.',
      'Runtime Data Areas 중 **Heap**(객체/배열/String Pool)과 **Metaspace**(Java 8+ 클래스 메타데이터·런타임 상수 풀, OS Native Memory 사용)는 모든 스레드가 공유하고, **JVM Stack · PC Register · Native Method Stack**은 스레드마다 독립 생성됩니다.',
      'GC는 **GC Root**(Stack 지역 변수, `static` 변수, 활성 스레드, JNI 참조)로부터 도달 가능성(**Reachability**)을 판별합니다. 대부분의 객체가 생성 직후 금방 죽는다는 약한 세대별 가설에 따라 Young(Eden + Survivor S0/S1) 영역의 Minor GC는 빈번하고 빠르며, 살아남은 객체가 Old로 승격(Promotion)됩니다.',
      '**G1GC**(Java 9~17+ 기본 GC)는 힙을 동일한 Region 단위로 쪼개 회수 효율이 높은(Garbage First) Region을 우선 수집하며 목표 STW 일시정지 시간(`-XX:MaxGCPauseMillis`)을 맞춥니다. **ZGC**는 Colored Pointers와 Load Barrier로 힙 크기와 무관하게 수 ms(또는 1ms 미만) 이하의 초저지연 STW를 달성합니다.',
    ],
    formulas: [],
    assumptions: [
      'Java 8에서 `PermGen`이 제거되고 **Metaspace**로 대체되었습니다. Metaspace는 힙 내부가 아니라 OS 네이티브 메모리에 위치하며 `-XX:MaxMetaspaceSize`를 지정하지 않으면 리플렉션/동적 프록시 클래스 생성 폭주 시 OS 메모리 전체를 소진할 수 있습니다.',
      '`WeakHashMap`은 키를 `WeakReference`로 감싸므로 외부에서 키에 대한 강참조(Strong Reference)가 모두 사라지면 다음 GC 시 해당 엔트리가 자동으로 제거됩니다.',
      '스레드 풀 환경에서 `ThreadLocal`에 값을 넣고 `finally`에서 `.remove()`를 호출하지 않으면, 워커 스레드가 살아 있는 동안(`Thread` -> `ThreadLocalMap` -> `Entry.value`) 참조가 계속 남아 메모리 누수와 데이터 오염을 일으킵니다.',
    ],
    examTraps: [
      {
        id: 'trap-jjvm-gc-leak',
        title: 'GC가 있으니 Java에서는 메모리 누수(OOM)가 안 난다는 오해',
        trap: '사용하지 않는 객체를 더 이상 쓰지 않으면 GC가 알아서 다 수거하므로 메모리 누수를 걱정할 필요가 없다고 생각합니다.',
        correction:
          '논리적으로는 더 이상 쓰지 않더라도 `static` 컬렉션, 해지되지 않은 리스너, 닫히지 않은 `ThreadLocal`에 참조가 연결되어 있으면 GC Root로부터 도달 가능(Reachable) 판정을 받아 영원히 수거되지 않고 `OutOfMemoryError: Java heap space`를 유발합니다.',
      },
      {
        id: 'trap-jjvm-metaspace-location',
        title: 'Java 8+ Metaspace를 Heap 내부 영역으로 착각하는 함정',
        trap: 'Java 8 이후에도 클래스 메타데이터가 PermGen이나 Old Gen(Heap) 내부에 저장되므로 `-Xmx`만 키우면 `OutOfMemoryError: Metaspace`를 막을 수 있다고 생각합니다.',
        correction:
          'Metaspace는 Heap 바깥의 **OS Native Memory**를 사용합니다. 동적 프록시/리플렉션 클래스 로딩 누수로 `Metaspace OOM`이 나면 `-Xmx`가 아니라 누수 클래스로더 정리 및 `-XX:MaxMetaspaceSize` 설정으로 대응해야 합니다.',
      },
      {
        id: 'trap-jjvm-system-gc',
        title: 'System.gc() 호출을 즉시 회수 보장 및 저비용 연산으로 오해하는 함정',
        trap: '메모리가 부족해 보일 때마다 코드에 `System.gc()`를 주기적으로 넣으면 성능과 메모리 효율이 좋아진다고 생각합니다.',
        correction:
          '`System.gc()`는 JVM에게 GC 수행을 **권고**할 뿐 즉시 회수를 보장하지 않으며, 대부분의 설정에서 전체 애플리케이션을 멈추는 무거운 **Full GC(STW)**를 유발해 레이턴시 급증을 초래합니다(`-XX:+DisableExplicitGC`로 차단하는 경우 많음).',
      },
      {
        id: 'trap-jjvm-weakhashmap-strong-key',
        title: 'WeakHashMap에 String 리터럴 키나 Value->Key 강참조를 넣는 함정',
        trap: '`WeakHashMap<String, Data>`에 `"temp"` 같은 리터럴 키를 넣거나, Value 객체가 Key 객체를 필드로 직접 참조하게 두어도 자동 수거된다고 착각합니다.',
        correction:
          '문자열 리터럴 `"temp"`는 String Pool에 강참조로 계속 살아 있으므로 절대 GC되지 않습니다. 또한 Value가 Key를 강참조하면 `WeakHashMap` 내부 Entry 테이블이 Value를 잡고 있어 순환 강참조가 형성되어 엔트리가 수거되지 않습니다.',
      },
    ],
    nuanceComparisons: [
      {
        id: 'nuance-jjvm-permgen-vs-metaspace',
        leftLabel: '`PermGen` (Java 7 이하)',
        rightLabel: '`Metaspace` (Java 8 이상)',
        difference:
          '`PermGen`은 고정 크기 연속 메모리로 String Pool(Java 6까지)과 클래스 메타데이터를 보관해 크기 초과 시 빈번히 OOM이 났습니다. `Metaspace`는 OS Native Memory에서 필요에 따라 동적으로 확장됩니다.',
        whenToUse:
          'Java 8/11/17+ 환경에서는 `-XX:PermSize`가 무효화되며 `-XX:MetaspaceSize` / `-XX:MaxMetaspaceSize` 옵션을 사용합니다.',
      },
      {
        id: 'nuance-jjvm-g1gc-vs-zgc',
        leftLabel: '`G1GC` (Java 17 기본 · 균형형)',
        rightLabel: '`ZGC` (초저지연 · 대용량 힙)',
        difference:
          '`G1GC`는 Region 단위 수집으로 처리량과 지연 시간의 균형을 맞추며 힙이 커질수록 Mixed GC STW 시간이 다소 늘 수 있습니다. `ZGC`는 Colored Pointers와 Load Barrier로 거의 모든 단계를 애플리케이션 스레드와 동시(Concurrent) 수행하여 수십 GB 힙에서도 STW를 수 ms 이하로 유지합니다.',
        whenToUse:
          '대부분의 범용 서버에는 기본 `G1GC`를, 결제/트레이딩/대용량 캐시처럼 tail latency(p99) STW 스파이크를 극도로 줄여야 하는 워크로드에는 `ZGC`(`-XX:+UseZGC`)를 선택합니다.',
      },
      {
        id: 'nuance-jjvm-strong-vs-weak',
        leftLabel: '`Strong Reference` (일반 참조)',
        rightLabel: '`WeakReference` / `WeakHashMap`',
        difference:
          '강참조가 1개라도 남아 있으면 OOM이 나기 전까지 절대 GC 대상이 되지 않습니다. 약한 참조(`WeakReference`)는 다른 강참조가 모두 끊기면 메모리가 넉넉해도 다음 GC 사이클에 즉시 수거됩니다.',
        whenToUse:
          '메모리 누수 없이 객체 수명 주기에 맞춘 메타데이터/캐시 매핑을 유지할 때 `WeakHashMap`을 사용합니다.',
      },
    ],
  },
  java: {
    snippets: [
      {
        id: 'java-memory-leak-vs-weakhashmap',
        title: 'static HashMap 누수 vs WeakHashMap & ThreadLocal.remove() 패턴',
        library: 'java-jvm',
        description:
          '강참조 정적 캐시와 ThreadLocal 미해제가 유발하는 메모리 누수를 WeakHashMap과 try-finally remove()로 개선하는 예제입니다.',
        code: `import java.util.Map;
import java.util.WeakHashMap;

public class MemoryLeakSafeDemo {
    static final class SessionKey {
        private final String id;
        SessionKey(String id) { this.id = id; }
        @Override public String toString() { return id; }
    }

    // 안전: 외부에서 SessionKey 강참조가 사라지면 다음 GC 시 엔트리 자동 회수
    private static final Map<SessionKey, String> SAFE_CACHE = new WeakHashMap<>();
    private static final ThreadLocal<String> TRACE_CTX = new ThreadLocal<>();

    public static void handleRequest(SessionKey key, String traceId) {
        SAFE_CACHE.put(key, "session-payload");
        TRACE_CTX.set(traceId);
        try {
            System.out.println("trace=" + TRACE_CTX.get() + ", size=" + SAFE_CACHE.size());
        } finally {
            // 스레드 풀 환경에서 ThreadLocal.remove() 누락 시 메모리 누수 및 이전 요청 정보 오염!
            TRACE_CTX.remove();
        }
    }

    public static void main(String[] args) {
        SessionKey key = new SessionKey("S-100");
        handleRequest(key, "REQ-1");
        System.out.println("after finally trace = " + TRACE_CTX.get()); // null
    }
}`,
        notes: [
          'WeakHashMap 키는 new SessionKey(...)처럼 독립 객체여야 하며, String 리터럴은 String Pool 강참조 때문에 수거되지 않습니다.',
          '멀티스레드에서 SAFE_CACHE에 동시 접근한다면 Collections.synchronizedMap(new WeakHashMap<>()) 또는 Caffeine 같은 weakKeys 지원 캐시를 사용하세요.',
        ],
      },
      {
        id: 'java-classloader-delegation-check',
        title: 'ClassLoader 계층(Application -> Platform -> Bootstrap) 확인',
        library: 'java-jvm',
        description:
          '사용자 클래스, 표준 확장 모듈, JDK 코어 클래스가 서로 다른 클래스로더에 의해 로딩됨을 확인합니다.',
        code: `import java.sql.Connection;

public class ClassLoaderHierarchyDemo {
    public static void main(String[] args) {
        ClassLoader appLoader = ClassLoaderHierarchyDemo.class.getClassLoader();
        ClassLoader platformLoader = Connection.class.getClassLoader();
        ClassLoader bootstrapLoader = String.class.getClassLoader(); // 네이티브 C++ 로더라 null 출력

        System.out.println("App ClassLoader       : " + appLoader);
        System.out.println("Platform ClassLoader  : " + platformLoader);
        System.out.println("Bootstrap ClassLoader : " + bootstrapLoader);
    }
}`,
        notes: [
          'Bootstrap ClassLoader는 JVM 네이티브(C++)로 구현되어 있어 Java 코드에서 getClassLoader() 호출 시 null을 반환합니다.',
          '부모 위임 모델 덕분에 동일한 FQCN(java.lang.String)을 애플리케이션 경로에 두어도 Bootstrap이 먼저 로딩하므로 코어 API 보안이 유지됩니다.',
        ],
      },
    ],
    resultTables: [
      {
        id: 'java-jvm-runtime-areas-table',
        title: 'JVM Runtime Data Areas 메모리 영역별 구조 및 OOM 유형표',
        sourceLibrary: 'java-jvm',
        description: '스레드 공유 여부, 저장 대상, 대표 OutOfMemory/StackOverflow 오류를 정리한 표입니다.',
        columns: ['영역 이름', '스레드 공유', '저장 대상', '대표 메모리 오류'],
        rows: [
          ['JVM Stack', '스레드별 독립', '메서드 Stack Frame (지역변수, 피연산자 스택)', 'StackOverflowError'],
          ['PC Register', '스레드별 독립', '현재 실행 중인 바이트코드 명령 주소', '해당 없음'],
          ['Heap (Young/Old)', '전체 스레드 공유', 'new 객체, 배열, String Pool (Java 7+)', 'OutOfMemoryError: Java heap space'],
          ['Metaspace', '전체 스레드 공유', '클래스 메타데이터, 메서드 바이트코드, 상수 풀', 'OutOfMemoryError: Metaspace'],
        ],
        interpretationPoints: [
          '무한 재귀 호출은 Heap이 아니라 스레드별 `JVM Stack` 프레임을 소진하므로 `StackOverflowError`를 발생시킵니다.',
          'Java 8+에서 `Metaspace`는 OS Native Memory를 사용하므로 리플렉션/프록시 클래스 누수 시 `-Xmx`가 충분해도 `Metaspace` 오류가 발생할 수 있습니다.',
        ],
      },
      {
        id: 'java-gc-collectors-table',
        title: '주요 Garbage Collector (Parallel · G1GC · ZGC) 비교표',
        sourceLibrary: 'java-jvm',
        description: '처리량, 지연 시간(STW), 권장 JVM 옵션 및 적용 기준 비교표입니다.',
        columns: ['GC 종류', '핵심 메커니즘', 'STW 지연 특성', '대표 JVM 플래그 / 적용 대상'],
        rows: [
          ['Parallel GC', '다중 스레드 Stop-The-World 일괄 수집', '긴 STW 가능 (최대 처리량 우선)', '-XX:+UseParallelGC (배치·오프라인 처리)'],
          ['G1GC (Java 17 기본)', 'Region 분할 + Garbage First 목표 시간 수집', '예측 가능한 중간 수준 STW (10~200ms)', '-XX:+UseG1GC -XX:MaxGCPauseMillis=200'],
          ['ZGC', 'Colored Pointers + Load Barrier 동시 재배치', '힙 크기 무관 초저지연 (< 1~10ms)', '-XX:+UseZGC (대규모 힙·저지연 API)'],
        ],
        interpretationPoints: [
          'Java 17에서는 별도 옵션을 주지 않으면 `G1GC`가 기본 활성화됩니다.',
          'G1GC는 전체 힙을 세대별 연속 주소로 고정하지 않고 수천 개의 작은 Region으로 동적 할당해 단편화를 줄입니다.',
        ],
      },
    ],
  },
  practiceMissions: [
    {
      id: 'mission-java-jvm-memory-leak-fix',
      title: 'static 누수 캐시를 WeakHashMap과 ThreadLocal.remove()로 개선',
      difficulty: 'intermediate',
      description:
        '`LeakingSessionRegistry`는 `static HashMap`으로 요청 키를 영구 보유하고 `ThreadLocal`을 해제하지 않아 스레드 풀에서 메모리 누수를 유발합니다. 이를 `WeakHashMap`과 `try-finally` 내부 `remove()` 패턴으로 안전하게 개선하세요.',
      starterCode: `import java.util.HashMap;
import java.util.Map;
import java.util.WeakHashMap;

public class Main {
    static final class SessionKey {
        private final String sessionId;

        SessionKey(String sessionId) {
            this.sessionId = sessionId;
        }

        @Override
        public String toString() {
            return sessionId;
        }
    }

    static class SafeSessionRegistry {
        // TODO 1: 강참조 HashMap 대신 WeakHashMap을 사용해 키 참조가 끊기면 GC 대상이 되게 하세요.
        private final Map<SessionKey, String> cache = new HashMap<>();
        private final ThreadLocal<String> requestTrace = new ThreadLocal<>();

        public void register(SessionKey key, String metadata) {
            cache.put(key, metadata);
        }

        // TODO 2: try-finally 블록으로 작업 완료/예외 후 반드시 requestTrace.remove()를 호출하세요.
        public void withTrace(String traceId, Runnable action) {
            requestTrace.set(traceId);
            action.run();
        }

        public int cacheSize() {
            return cache.size();
        }

        public String currentTrace() {
            return requestTrace.get();
        }
    }

    public static void main(String[] args) {
        SafeSessionRegistry registry = new SafeSessionRegistry();
        SessionKey tempKey = new SessionKey("temp-session-1");
        registry.register(tempKey, "user-payload");
        System.out.println("registeredSize=" + registry.cacheSize());

        registry.withTrace("trace-99", () -> {
            System.out.println("insideTrace=" + registry.currentTrace());
        });
        System.out.println("afterTrace=" + registry.currentTrace());
    }
}`,
      testCases: [
        {
          id: 'tc-u9-weakhashmap',
          name: 'WeakHashMap 기반 GC 회수 가능 캐시',
          input: 'register(new SessionKey("temp-session-1"), "user-payload")',
          expectedOutput: 'registeredSize=1 (외부 강참조 해제 시 다음 GC 회수 대상)',
          scenario: '키 객체의 강참조가 사라졌을 때 캐시가 영구 누수를 일으키지 않도록 WeakHashMap을 사용해야 합니다.',
        },
        {
          id: 'tc-u9-threadlocal-remove',
          name: 'ThreadLocal try-finally 정리 검증',
          input: 'withTrace("trace-99", action) 실행 후 currentTrace()',
          expectedOutput: 'insideTrace=trace-99, afterTrace=null',
          scenario: '작업 종료 후 ThreadLocal 값이 남지 않아야(null) 스레드 풀 재사용 시 누수·오염을 막을 수 있습니다.',
        },
      ],
      validationRules: [
        {
          id: 'rule-u9-weakhashmap',
          label: 'WeakHashMap 인스턴스 생성 및 적용',
          pattern: 'new\\s+WeakHashMap\\s*<',
          feedback: '`cache` 필드를 `new HashMap<>()` 대신 `new WeakHashMap<>()`으로 초기화하세요.',
        },
        {
          id: 'rule-u9-threadlocal-finally',
          label: 'try-finally 블록 내 requestTrace.remove() 호출',
          pattern: 'try\\s*\\{[\\s\\S]*?action\\.run\\s*\\(\\s*\\)[\\s\\S]*?finally\\s*\\{[\\s\\S]*?requestTrace\\.remove\\s*\\(\\s*\\)',
          feedback: '`withTrace`에서 `try { action.run(); } finally { requestTrace.remove(); }`를 사용해 `ThreadLocal` 누수를 방지하세요.',
        },
      ],
      solutionCode: `import java.util.Map;
import java.util.WeakHashMap;

public class Main {
    static final class SessionKey {
        private final String sessionId;

        SessionKey(String sessionId) {
            this.sessionId = sessionId;
        }

        @Override
        public String toString() {
            return sessionId;
        }
    }

    static class SafeSessionRegistry {
        private final Map<SessionKey, String> cache = new WeakHashMap<>();
        private final ThreadLocal<String> requestTrace = new ThreadLocal<>();

        public void register(SessionKey key, String metadata) {
            cache.put(key, metadata);
        }

        public void withTrace(String traceId, Runnable action) {
            requestTrace.set(traceId);
            try {
                action.run();
            } finally {
                requestTrace.remove();
            }
        }

        public int cacheSize() {
            return cache.size();
        }

        public String currentTrace() {
            return requestTrace.get();
        }
    }

    public static void main(String[] args) {
        SafeSessionRegistry registry = new SafeSessionRegistry();
        SessionKey tempKey = new SessionKey("temp-session-1");
        registry.register(tempKey, "user-payload");
        System.out.println("registeredSize=" + registry.cacheSize());

        registry.withTrace("trace-99", () -> {
            System.out.println("insideTrace=" + registry.currentTrace());
        });
        System.out.println("afterTrace=" + registry.currentTrace());
    }
}`,
      solutionExplanation:
        '`WeakHashMap`은 `SessionKey`를 약한 참조(`WeakReference`)로 보유하므로 요청 처리가 끝나 `tempKey` 강참조가 사라지면 다음 GC 때 자동으로 엔트리가 수거됩니다. 또한 `withTrace`의 `finally { requestTrace.remove(); }`는 스레드 풀 워커 스레드 내부 `ThreadLocalMap`에 이전 요청 값이 잔존하는 누수를 원천 차단합니다.',
    },
  ],
};
