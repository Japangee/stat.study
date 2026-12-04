import type { Topic } from '@/types/content';

export const javaMultithreadingSyncTopic: Topic = {
  id: 'java-multithreading-sync',
  order: 7,
  subject: 'java',
  category: 'java-concurrency',
  title: '멀티스레딩과 동기화 기초',
  titleEn: 'Multithreading, synchronized, volatile Visibility vs Atomicity & Deadlock',
  summary:
    'Thread 6가지 생명주기, JMM 기반 volatile 가시성 vs 원자성(AtomicInteger/CAS), synchronized 모니터 락 범위(this vs .class), 그리고 데드락 4대 조건과 락 순서 통일(Lock Ordering) 해결법을 정리합니다.',
  tags: ['Thread 상태', 'synchronized', 'volatile', 'AtomicInteger', '데드락'],
  theory: {
    overview:
      '멀티스레드 환경에서는 각 스레드의 CPU 코어 캐시와 메인 메모리 사이의 가시성(Visibility) 불일치, 그리고 읽기-수정-쓰기(`count++`) 복합 연산 중 스레드 스위칭으로 인한 경쟁 상태(Race Condition)가 발생합니다. `volatile`, `synchronized`, `AtomicInteger`의 차이를 정확히 구분하고 데드락 조건을 구조적으로 깨는 설계가 필수입니다.',
    keyPoints: [
      'Java `Thread.State`는 6가지(`NEW`, `RUNNABLE`, `BLOCKED`, `WAITING`, `TIMED_WAITING`, `TERMINATED`)입니다. 새 OS/가상 스레드를 띄우려면 반드시 `.start()`를 호출해야 하며 `.run()` 직접 호출은 현재 스레드에서 일반 메서드를 동기 실행할 뿐입니다.',
      'Java Memory Model(JMM)에서 `volatile`은 CPU 캐시 대신 메인 메모리에서 직접 읽고 쓰도록 강제해 **가시성(Visibility)**과 명령어 재정렬 방지(Happens-Before)를 보장하지만, `count++` 같은 복합 연산의 **원자성(Atomicity)**은 보장하지 못합니다.',
      '`synchronized`는 모니터 락을 획득한 스레드만 임계 영역에 진입시키고, 락 해제 시 변경 내용을 메인 메모리에 플러시하므로 가시성과 원자성을 **모두** 보장합니다(동일 스레드 재진입 Reentrancy 허용).',
      '`AtomicInteger` 등 원자적 변수는 락을 걸지 않고 CPU의 **CAS(Compare-And-Swap)** 명령어를 사용해 비차단(Lock-free) 방식으로 원자성과 가시성을 동시에 보장합니다.',
      '데드락(Deadlock)은 4가지 조건(**상호 배제, 점유와 대기, 비선점, 순환 대기**)이 모두 성립할 때 발생하며, 실무에서는 복수 락을 항상 고정된 순서(예: 고유 ID 오름차순)로 획득해 **순환 대기**를 끊는 것이 가장 확실한 예방법입니다.',
    ],
    formulas: [],
    assumptions: [
      '인스턴스 `synchronized` 메서드는 `this` 인스턴스 모니터 락을 사용하고, `static synchronized` 메서드는 해당 클래스 객체(`ClassName.class`) 모니터 락을 사용하므로 서로 다른 락입니다.',
      '`ReentrantLock`은 `synchronized`와 달리 `tryLock(timeout)`·인터럽트 응답(`lockInterruptibly`)·공정 락 옵션을 제공하지만 반드시 `try-finally` 블록에서 `lock.unlock()`을 직접 호출해야 합니다.',
      '`Object.wait()`, `notify()`, `notifyAll()`은 반드시 해당 객체의 모니터 락(`synchronized (obj)`) 내부에서만 호출해야 하며(그렇지 않으면 `IllegalMonitorStateException`), 깨어난 뒤에도 `if`가 아닌 `while (!condition)` 루프로 조건을 재검사(Spurious Wakeup 대비)해야 합니다.',
    ],
    examTraps: [
      {
        id: 'trap-jmt-volatile-increment',
        title: 'volatile int count에 count++를 써서 원자성이 보장된다고 믿는 함정',
        trap: '`volatile int count = 0;`으로 선언하면 여러 스레드가 `count++`를 호출해도 값이 누락되지 않는다고 생각합니다.',
        correction:
          '`count++`는 (1) 읽기 (2) +1 더하기 (3) 쓰기 3단계의 복합 연산입니다. `volatile`은 가시성만 보장하므로 두 스레드가 동시에 같은 값을 읽어 덮어쓰는 Lost Update가 발생합니다. 반드시 `AtomicInteger` 또는 `synchronized`를 써야 합니다.',
      },
      {
        id: 'trap-jmt-run-vs-start',
        title: 'Thread.run() 직접 호출 & BLOCKED vs WAITING 혼동 함정',
        trap: '`new Thread(task).run()`을 호출해도 별도 스레드에서 비동기 실행된다고 착각하거나, `sleep()`/`wait()` 대기 상태가 `BLOCKED`라고 생각합니다.',
        correction:
          '`.run()`은 일반 메서드 호출일 뿐이며 `.start()`를 불러야 새 스레드가 `RUNNABLE` 상태로 시작됩니다. 또한 `BLOCKED`는 오직 `synchronized` 모니터 락 진입 대기 상태이고, `Thread.sleep(ms)`는 `TIMED_WAITING`, `Object.wait()`/`Thread.join()`은 `WAITING` 상태입니다.',
      },
      {
        id: 'trap-jmt-lock-scope',
        title: '인스턴스 synchronized와 static synchronized가 서로 막아줄 것이라는 오해',
        trap: '같은 클래스 안에 `synchronized void a()`와 `static synchronized void b()`가 있으면 동시에 실행되지 않을 것이라 생각합니다.',
        correction:
          '인스턴스 메서드는 `this` 인스턴스 락을, `static` 메서드는 `ClassName.class` 락을 사용합니다. 락 객체가 서로 다르므로 두 스레드가 `a()`와 `b()`를 동시에 진입해 공유 정적 자원을 훼손할 수 있습니다.',
      },
      {
        id: 'trap-jmt-deadlock-order',
        title: '계좌 이체 등 다중 락에서 파라미터 순서대로 락을 거는 데드락 함정',
        trap: '`transfer(Account from, Account to)`에서 `synchronized (from) { synchronized (to) { ... } }`로 구현하면 안전하다고 생각합니다.',
        correction:
          '스레드 1이 `transfer(A, B)`로 A 락을 잡고 스레드 2가 동시에 `transfer(B, A)`로 B 락을 잡으면 서로 상대방 락을 영원히 기다리는 **순환 대기 데드락**이 발생합니다. `Account.id` 비교로 항상 작은 ID 먼저 락을 획득하도록 순서를 통일해야 합니다.',
      },
    ],
    nuanceComparisons: [
      {
        id: 'nuance-jmt-volatile-vs-sync',
        leftLabel: '`volatile` (가시성 · 재정렬 방지)',
        rightLabel: '`synchronized` / `AtomicInteger` (가시성 + 원자성)',
        difference:
          '`volatile`은 락 없이 메인 메모리 직독/직서로 최신 값 가시성만 보장하며 단일 스레드 쓰기·다중 스레드 읽기 플래그(`volatile boolean running`)에 적합합니다. `synchronized`와 `AtomicInteger`는 복합 연산(`count++`, check-then-act)의 원자성까지 보장합니다.',
        whenToUse:
          '단순 상태 플래그 전파에는 `volatile`을, 카운터 증감·잔액 변경·복수 불변식 갱신에는 `AtomicInteger` 또는 `synchronized`를 사용합니다.',
      },
      {
        id: 'nuance-jmt-blocked-vs-waiting',
        leftLabel: '`BLOCKED` (모니터 락 경합 대기)',
        rightLabel: '`WAITING` / `TIMED_WAITING` (조건/시간 대기)',
        difference:
          '`BLOCKED`는 다른 스레드가 쥔 `synchronized` 락이 풀리기를 수동적으로 기다리는 상태입니다. `WAITING`/`TIMED_WAITING`은 `wait()`, `join()`, `sleep()`, `LockSupport.park()` 호출로 자발적으로 CPU를 양보하고 신호/시간 만료를 기다리는 상태입니다.',
        whenToUse:
          '스레드 덤프(Thread Dump) 분석 시 다수 스레드가 `BLOCKED`라면 락 경합 병목을, `WAITING`이라면 풀 대기나 `wait()` 신호 누락 여부를 점검합니다.',
      },
      {
        id: 'nuance-jmt-sync-vs-reentrantlock',
        leftLabel: '`synchronized` (암묵적 모니터 락)',
        rightLabel: '`ReentrantLock` (명시적 JUC 락)',
        difference:
          '`synchronized`는 블록 종료·예외 시 JVM이 자동 해제해 실수가 없지만 타임아웃이나 인터럽트 취소가 불가합니다. `ReentrantLock`은 `tryLock(timeout)`으로 데드락 회피 및 다중 `Condition` 분리가 가능하지만 `finally { unlock(); }` 누락 시 치명적입니다.',
        whenToUse:
          '단순 임계 영역에는 `synchronized`를, 타임아웃 기반 락 획득·인터럽트 응답·공정성(Fairness)이 필요할 때만 `ReentrantLock`을 사용합니다.',
      },
    ],
  },
  java: {
    snippets: [
      {
        id: 'java-volatile-vs-atomic-demo',
        title: 'volatile count++ 경쟁 실패 vs AtomicInteger CAS 원자성 보장',
        library: 'java-concurrent',
        description:
          '두 스레드가 동시에 10,000번씩 증가시킬 때 volatile int의 유실 가능성과 AtomicInteger의 정확한 합산 결과를 비교합니다.',
        code: `import java.util.concurrent.atomic.AtomicInteger;

public class VisibilityVsAtomicityDemo {
    private static volatile int volatileCount = 0; // 가시성 O, 원자성 X
    private static final AtomicInteger atomicCount = new AtomicInteger(0); // CAS 원자성 O

    public static void main(String[] args) throws InterruptedException {
        Runnable task = () -> {
            for (int i = 0; i < 10_000; i++) {
                volatileCount++;           // 비원자적 Read-Modify-Write
                atomicCount.incrementAndGet(); // 원자적 CAS 루프
            }
        };

        Thread t1 = new Thread(task);
        Thread t2 = new Thread(task);
        t1.start();
        t2.start();
        t1.join();
        t2.join();

        System.out.println("volatileCount (may < 20000) = " + volatileCount);
        System.out.println("atomicCount   (always 20000) = " + atomicCount.get());
    }
}`,
        notes: [
          'volatileCount는 실행할 때마다 20,000보다 작은 값(예: 14,320)이 나올 수 있는 전형적인 Race Condition입니다.',
          '경합이 매우 심한 단순 통계 카운터라면 Java 8+ LongAdder가 내부 셀 분산으로 AtomicLong보다 더 높은 처리량을 냅니다.',
        ],
      },
      {
        id: 'java-deadlock-lock-ordering',
        title: 'ID 기반 락 순서 통일(Lock Ordering)로 계좌 이체 데드락 방지',
        library: 'java-concurrent',
        description:
          'A->B와 B->A 동시 이체 시 계좌 ID 순서대로 항상 같은 순서로 락을 획득하여 순환 대기 데드락을 원천 차단합니다.',
        code: `public class DeadlockSafeTransfer {
    static final class Account {
        private final long id;
        private int balance;

        Account(long id, int balance) {
            this.id = id;
            this.balance = balance;
        }

        public long id() { return id; }
        public int balance() { return balance; }
    }

    public static void transfer(Account from, Account to, int amount) {
        if (from.id() == to.id()) return;
        // 핵심: 항상 id가 작은 계좌의 모니터 락부터 획득하여 순환 대기(Circular Wait) 제거
        Account first = from.id() < to.id() ? from : to;
        Account second = from.id() < to.id() ? to : from;

        synchronized (first) {
            synchronized (second) {
                if (from.balance < amount) {
                    throw new IllegalStateException("잔액 부족");
                }
                from.balance -= amount;
                to.balance += amount;
            }
        }
    }
}`,
        notes: [
          '동일 id 객체가 서로 다른 인스턴스로 들어올 수 있는 경우를 대비한다면 System.identityHashCode 기반 tie-breaker 락까지 고려할 수 있습니다.',
          'Java 21 가상 스레드(Virtual Threads)에서는 synchronized 블록 내부 I/O 시 캐리어 스레드 Pinning 이슈를 피하기 위해 ReentrantLock이 권장됩니다.',
        ],
      },
    ],
    resultTables: [
      {
        id: 'java-sync-primitives-table',
        title: 'Java 동시성 기본 도구 비교표 (volatile · synchronized · Atomic · ReentrantLock)',
        sourceLibrary: 'java-concurrent',
        description: '가시성, 원자성, 블로킹 여부 및 대표 사용처를 비교한 요약표입니다.',
        columns: ['도구', '가시성', '원자성', '블로킹 여부 / 타임아웃', '대표 활용 사례'],
        rows: [
          ['volatile 변수', '보장', '단일 읽기/쓰기만', 'Lock-free / 해당 없음', '종료 플래그(volatile boolean stop)'],
          ['AtomicInteger (CAS)', '보장', '단일 변수 복합 연산', 'Lock-free (CAS 스핀)', '고속 카운터, 시퀀스 채번'],
          ['synchronized', '보장', '임계 영역 전체', 'BLOCKED 대기 / 타임아웃 불가', '단순 복수 필드 불변식 보호'],
          ['ReentrantLock', '보장', '임계 영역 전체', 'tryLock(timeout) 가능', '인터럽트·타임아웃·Condition 분리 필요 시'],
        ],
        interpretationPoints: [
          '단일 변수의 증감은 `AtomicInteger`, 여러 필드(`from.balance`와 `to.balance`)를 동시에 일관되게 갱신해야 할 때는 락(`synchronized`/`ReentrantLock`)이 필요합니다.',
          '`volatile` 하나만으로 두 스레드의 `count++` 경쟁을 막을 수 없다는 점은 시험 단골 함정입니다.',
        ],
      },
      {
        id: 'java-thread-state-table',
        title: 'Thread.State 6대 상태 전이 및 스레드 덤프 해석표',
        sourceLibrary: 'java-concurrent',
        description: '스레드 상태별 발생 원인과 복구/진단 포인트를 정리한 표입니다.',
        columns: ['Thread.State', '진입 계기', '해제 조건', '운영 장애 진단 포인트'],
        rows: [
          ['NEW', 'new Thread(r) 생성 직후', 'start() 호출', 'start() 미호출 시 스레드 시작 안 됨'],
          ['RUNNABLE', 'start() 호출 / 실행 중·대기 중', 'OS 스케줄러 실행 또는 종료', 'CPU 100% 장애 시 RUNNABLE 무한루프 확인'],
          ['BLOCKED', '다른 스레드의 synchronized 락 대기', '락 소유 스레드의 임계 영역 종료', '다수 BLOCKED 시 락 경합 또는 데드락 의심'],
          ['WAITING', 'wait(), join(), LockSupport.park()', 'notify(), 대상 스레드 종료, unpark()', '응답 없을 시 영구 대기 여부 확인'],
          ['TIMED_WAITING', 'sleep(ms), wait(ms), tryLock(ms)', '시간 만료 또는 인터럽트·신호', '정상 폴링 또는 외부 I/O 타임아웃 대기'],
          ['TERMINATED', 'run() 정상 종료 또는 미처리 예외', '재시작 불가 (일회성)', 'UncaughtExceptionHandler 로깅 점검'],
        ],
        interpretationPoints: [
          '동일한 모니터 락을 서로 점유한 채 상대 락을 기다리는 데드락이 걸리면 스레드 덤프에 두 스레드 모두 `BLOCKED`로 찍히며 JVM이 데드락 감지 정보를 함께 출력합니다.',
          '종료(`TERMINATED`)된 `Thread` 객체에 `.start()`를 다시 호출하면 `IllegalThreadStateException`이 발생합니다.',
        ],
      },
    ],
  },
  practiceMissions: [
    {
      id: 'mission-java-thread-safe-counter-transfer',
      title: 'AtomicInteger 카운터 & 락 순서 통일 데드락 안전 계좌 이체 구현',
      difficulty: 'intermediate',
      description:
        '`SafeCounter`의 `volatile int` + `++` 경쟁 버그를 `AtomicInteger`로 수정하고, `transfer()` 메서드가 계좌 ID(`id()`) 순서대로 락을 획득해 `A->B`와 `B->A` 동시 이체 시 데드락 없이 총잔액(`2000`)을 보존하도록 완성하세요.',
      starterCode: `import java.util.concurrent.atomic.AtomicInteger;

public class Main {
    // TODO 1: volatile int 대신 AtomicInteger를 사용해 count++ 경쟁 상태(Race Condition)를 해결하세요.
    static class SafeCounter {
        private volatile int count = 0;

        public int increment() {
            return ++count;
        }

        public int get() {
            return count;
        }
    }

    static final class Account {
        private final long id;
        private int balance;

        Account(long id, int balance) {
            this.id = id;
            this.balance = balance;
        }

        public long id() { return id; }
        public int balance() { return balance; }
        void debit(int amount) { balance -= amount; }
        void credit(int amount) { balance += amount; }
    }

    // TODO 2: from, to 계좌의 id()를 비교해 항상 작은 id 계좌부터 synchronized 락을 획득하도록 수정하세요.
    public static void transfer(Account from, Account to, int amount) {
        synchronized (from) {
            synchronized (to) {
                if (from.balance() < amount) {
                    throw new IllegalStateException("잔액 부족");
                }
                from.debit(amount);
                to.credit(amount);
            }
        }
    }

    public static void main(String[] args) throws InterruptedException {
        SafeCounter counter = new SafeCounter();
        Thread t1 = new Thread(() -> {
            for (int i = 0; i < 1000; i++) counter.increment();
        });
        Thread t2 = new Thread(() -> {
            for (int i = 0; i < 1000; i++) counter.increment();
        });
        t1.start();
        t2.start();
        t1.join();
        t2.join();
        System.out.println("count=" + counter.get());

        Account a = new Account(1L, 1000);
        Account b = new Account(2L, 1000);
        Thread ab = new Thread(() -> {
            for (int i = 0; i < 50; i++) transfer(a, b, 10);
        });
        Thread ba = new Thread(() -> {
            for (int i = 0; i < 50; i++) transfer(b, a, 10);
        });
        ab.start();
        ba.start();
        ab.join();
        ba.join();
        System.out.println("total=" + (a.balance() + b.balance()));
    }
}`,
      testCases: [
        {
          id: 'tc-u7-atomic-counter',
          name: '2개 스레드 동시 1,000회 증가 원자성 보장',
          input: 't1(1000) + t2(1000) -> counter.get()',
          expectedOutput: 'count=2000',
          scenario: '경쟁 상태 없이 항상 정확히 2000을 출력해야 합니다.',
        },
        {
          id: 'tc-u7-lock-ordering',
          name: '양방향 동시 이체 데드락 회피 및 잔액 보존',
          input: 'ab(a->b 50회) || ba(b->a 50회)',
          expectedOutput: 'total=2000',
          scenario: '락 순서 통일로 교착 없이 종료되고 두 계좌 합계 2000이 유지되어야 합니다.',
        },
      ],
      validationRules: [
        {
          id: 'rule-u7-atomic-integer',
          label: 'AtomicInteger 및 incrementAndGet() 사용',
          pattern: 'new\\s+AtomicInteger\\s*\\([\\s\\S]*?\\.incrementAndGet\\s*\\(',
          feedback: '`SafeCounter`에서 `volatile int`를 제거하고 `AtomicInteger`와 `incrementAndGet()`을 사용하세요.',
        },
        {
          id: 'rule-u7-lock-ordering',
          label: 'Account.id() 비교를 통한 락 순서 통일 (first / second)',
          pattern: '(?:from|to)\\.id\\s*\\(\\)[\\s\\S]*?synchronized\\s*\\(\\s*first\\s*\\)[\\s\\S]*?synchronized\\s*\\(\\s*second\\s*\\)',
          feedback: '`from.id() < to.id()`로 `first`, `second` 계좌를 결정한 뒤 `synchronized (first) { synchronized (second) { ... } }` 순으로 락을 잡으세요.',
        },
      ],
      solutionCode: `import java.util.concurrent.atomic.AtomicInteger;

public class Main {
    static class SafeCounter {
        private final AtomicInteger count = new AtomicInteger(0);

        public int increment() {
            return count.incrementAndGet();
        }

        public int get() {
            return count.get();
        }
    }

    static final class Account {
        private final long id;
        private int balance;

        Account(long id, int balance) {
            this.id = id;
            this.balance = balance;
        }

        public long id() { return id; }
        public int balance() { return balance; }
        void debit(int amount) { balance -= amount; }
        void credit(int amount) { balance += amount; }
    }

    public static void transfer(Account from, Account to, int amount) {
        Account first = from.id() < to.id() ? from : to;
        Account second = from.id() < to.id() ? to : from;

        synchronized (first) {
            synchronized (second) {
                if (from.balance() < amount) {
                    throw new IllegalStateException("잔액 부족");
                }
                from.debit(amount);
                to.credit(amount);
            }
        }
    }

    public static void main(String[] args) throws InterruptedException {
        SafeCounter counter = new SafeCounter();
        Thread t1 = new Thread(() -> {
            for (int i = 0; i < 1000; i++) counter.increment();
        });
        Thread t2 = new Thread(() -> {
            for (int i = 0; i < 1000; i++) counter.increment();
        });
        t1.start();
        t2.start();
        t1.join();
        t2.join();
        System.out.println("count=" + counter.get());

        Account a = new Account(1L, 1000);
        Account b = new Account(2L, 1000);
        Thread ab = new Thread(() -> {
            for (int i = 0; i < 50; i++) transfer(a, b, 10);
        });
        Thread ba = new Thread(() -> {
            for (int i = 0; i < 50; i++) transfer(b, a, 10);
        });
        ab.start();
        ba.start();
        ab.join();
        ba.join();
        System.out.println("total=" + (a.balance() + b.balance()));
    }
}`,
      solutionExplanation:
        '`SafeCounter`는 `AtomicInteger.incrementAndGet()`을 통해 락 없이 CAS로 원자적 증가를 보장합니다. `transfer()`는 매개변수 위치(`from`/`to`)가 아니라 계좌 고유 식별자 `id()` 오름차순으로 `first` -> `second` 락 순서를 고정해 `A->B`와 `B->A`가 동시에 실행되어도 순환 대기 데드락이 절대 발생하지 않습니다.',
    },
  ],
};
