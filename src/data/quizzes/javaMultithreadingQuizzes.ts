import type { QuizQuestion } from '@/types/content';

export const javaMultithreadingQuizzes: QuizQuestion[] = [
  {
    id: 'q-jmt-01',
    topicId: 'java-multithreading-sync',
    subject: 'java',
    type: 'theory',
    difficulty: 'basic',
    question:
      'Java `Thread`의 생명주기(`Thread.State`)와 스레드 실행 메서드(`start()` vs `run()`)에 대한 설명으로 옳은 것은?',
    options: [
      '`new Thread(task).run()`을 호출하면 새로운 OS 스레드가 즉시 생성되어 비동기로 실행된다.',
      '`Thread.sleep(1000)`을 호출한 스레드는 모니터 락 경합을 의미하는 `BLOCKED` 상태가 된다.',
      '새 스레드를 시작하려면 반드시 `.start()`를 호출해야 `RUNNABLE` 상태로 전이되며, 다른 스레드의 `synchronized` 락을 기다리는 상태가 `BLOCKED`, `wait()`/`join()` 대기는 `WAITING`이다.',
      '실행이 끝나 `TERMINATED` 상태가 된 `Thread` 인스턴스는 `.start()`를 다시 호출하면 재사용할 수 있다.',
      '`Object.wait()`는 `synchronized` 블록 바깥에서 호출해도 안전하게 대기 상태로 전환된다.',
    ],
    correctIndex: 2,
    explanation:
      '`.run()` 직접 호출은 호출자 스레드에서 일반 메서드를 실행할 뿐입니다. `.start()`만이 JVM에 새 스레드 생성을 요청합니다. 또한 모니터 락 진입 대기가 `BLOCKED`, `wait()`/`join()`이 `WAITING`, `sleep(ms)`는 `TIMED_WAITING`입니다.',
    optionExplanations: [
      '오답: `.run()`은 새 스레드를 만들지 않고 현재 스레드 스택 위에서 메서드를 동기 호출할 뿐입니다.',
      '오답: `Thread.sleep(1000)`은 `BLOCKED`가 아니라 지정된 시간 동안 대기하는 `TIMED_WAITING` 상태입니다.',
      '정답: `.start()` 실행 규칙과 `BLOCKED`(모니터 락 대기) vs `WAITING`(조건/합류 대기) 구분이 모두 정확합니다.',
      '오답: 한 번 `TERMINATED`된 `Thread` 객체에 `.start()`를 재호출하면 `IllegalThreadStateException`이 발생합니다.',
      '오답: `wait()`/`notify()`는 해당 객체의 모니터 락(`synchronized`) 내부에서만 호출해야 하며 외부 호출 시 `IllegalMonitorStateException`이 발생합니다.',
    ],
  },
  {
    id: 'q-jmt-02',
    topicId: 'java-multithreading-sync',
    subject: 'java',
    type: 'theory',
    difficulty: 'intermediate',
    question:
      'Java Memory Model(JMM)에서 `volatile` 키워드가 보장하는 것과 보장하지 못하는 것을 옳게 설명한 것은?',
    options: [
      '`volatile`은 가시성과 `count++` 같은 복합 연산의 원자성을 모두 완벽히 보장한다.',
      '`volatile`은 CPU 캐시 대신 메인 메모리를 통해 최신 값을 읽고 쓰게 해 가시성과 명령어 재정렬 방지를 보장하지만, `count++` 같은 읽기-수정-쓰기 복합 연산의 원자성은 보장하지 못한다.',
      '`volatile`은 스레드 10개가 동시에 `volatile int x`를 증가시켜도 항상 10이 증가하도록 내부적으로 모니터 락을 획득한다.',
      '`volatile`은 원자성만 보장하고 가시성은 보장하지 않는다.',
      '`AtomicInteger` 역시 내부적으로 `volatile`만 사용하므로 `incrementAndGet()`에서도 값 유실이 발생한다.',
    ],
    correctIndex: 1,
    explanation:
      '`volatile`은 락을 쓰지 않고 메모리 배리어로 최신 값 **가시성(Visibility)**과 재정렬 방지만 보장합니다. `count++`는 읽기-더하기-쓰기의 3단계 복합 연산이므로 여러 스레드가 동시 갱신하면 값이 유실되며, 이때는 `AtomicInteger`(CAS) 또는 `synchronized`가 필요합니다.',
    optionExplanations: [
      '오답: `volatile`은 복합 연산(`count++`, check-then-act)의 원자성(Atomicity)을 보장하지 못합니다.',
      '정답: `volatile`의 가시성/Happens-Before 보장과 복합 연산 원자성 한계를 정확히 구분했습니다.',
      '오답: `volatile`은 락 프리(Lock-free) 메모리 가시성 제어 키워드이며 모니터 락을 잡지 않습니다.',
      '오답: 정반대입니다. `volatile`이 보장하는 것이 바로 가시성(Visibility)과 재정렬 방지입니다.',
      '오답: `AtomicInteger`는 `volatile` 변수와 하드웨어 CAS(`Compare-And-Swap`) 명령을 결합해 락 없이도 복합 연산 원자성을 보장합니다.',
    ],
  },
  {
    id: 'q-jmt-03',
    topicId: 'java-multithreading-sync',
    subject: 'java',
    type: 'theory',
    difficulty: 'intermediate',
    question:
      '`synchronized` 모니터 락의 대상(Scope) 및 재진입성(Reentrancy)에 대한 설명으로 옳은 것은?',
    options: [
      '같은 클래스의 인스턴스 `synchronized` 메서드와 `static synchronized` 메서드는 동일한 락을 공유하므로 서로 동시에 실행될 수 없다.',
      '인스턴스 `synchronized` 메서드는 `this` 인스턴스 락을, `static synchronized` 메서드는 `ClassName.class` 클래스 락을 사용하므로 서로 다른 락이며, 동일 스레드는 이미 획득한 락에 재진입할 수 있다.',
      '이미 `synchronized` 락을 쥔 스레드가 같은 객체의 또 다른 `synchronized` 메서드를 호출하면 자기 자신에 막혀 즉시 데드락이 걸린다.',
      '`synchronized` 블록 내부에서 예외가 던져지면 락이 해제되지 않아 다른 스레드들이 영원히 대기한다.',
      '다른 스레드가 락을 쥔 객체라도 `synchronized`가 없는 일반 메서드 호출까지 모두 차단된다.',
    ],
    correctIndex: 1,
    explanation:
      '인스턴스 `synchronized`는 `this` 모니터를, `static synchronized`는 클래스 객체(`.class`) 모니터를 사용합니다. 또한 Java의 모니터 락은 Reentrant(재진입 가능)이므로 같은 스레드가 보유 중인 락을 중첩 획득할 수 있고, 블록 종료·예외 시 JVM이 자동 해제합니다.',
    optionExplanations: [
      '오답: `this` 락과 `ClassName.class` 락은 별개 객체이므로 두 메서드는 동시에 실행될 수 있습니다.',
      '정답: `this` vs `.class` 모니터 락 구분과 동일 스레드 재진입성(Reentrancy)을 모두 정확히 설명합니다.',
      '오답: Java `synchronized`는 스레드별 진입 카운터를 두어 재진입(Reentrant)을 허용하므로 동일 스레드 호출로 데드락이 나지 않습니다.',
      '오답: `synchronized`는 블록을 정상 빠져나가든 예외로 탈출하든 JVM이 락을 자동으로 `monitorexit` 해제합니다.',
      '오답: `synchronized` 키워드가 붙지 않은 일반 메서드는 모니터 락을 확인하지 않으므로 자유롭게 동시 호출됩니다.',
    ],
  },
  {
    id: 'q-jmt-04',
    topicId: 'java-multithreading-sync',
    subject: 'java',
    type: 'theory',
    difficulty: 'intermediate',
    question:
      '데드락(Deadlock)이 성립하기 위한 4대 조건과 계좌 이체 등에서 데드락을 예방하는 가장 실용적인 전략은?',
    options: [
      '데드락 4대 조건 중 "상호 배제"를 제거하기 위해 잔액 계좌에서 모든 락을 완전히 없애야 한다.',
      '데드락은 상호 배제, 점유와 대기, 비선점, 순환 대기 4가지 조건이 모두 충족될 때 발생하며, 복수 락을 항상 고정된 순서(예: 계좌 ID 오름차순)로 획득해 **순환 대기**를 깨는 것이 표준 해법이다.',
      '`synchronized (from) { synchronized (to) ... }`처럼 호출 인자 순서대로 락을 잡으면 스레드 2개가 반대 방향으로 호출해도 데드락이 나지 않는다.',
      '`Thread.yield()`를 호출하면 이미 걸린 데드락이 자동으로 풀린다.',
      '`ReentrantLock`을 쓰면 락 순서를 거꾸로 잡아도 데드락이 절대 발생하지 않는다.',
    ],
    correctIndex: 1,
    explanation:
      '두 스레드가 서로 다른 계좌 `A`와 `B`를 반대 순서로 락 잡으면 상호 배제·점유와 대기·비선점·순환 대기가 모두 성립해 교착에 빠집니다. 계좌 ID 비교 등 전체 순서(Total Ordering)로 락 순서를 통일하면 순환 대기가 구조적으로 불가능해집니다.',
    optionExplanations: [
      '오답: 복수 계좌의 금전 잔액을 일관되게 갱신하려면 상호 배제(또는 낙관적/직렬 제어)가 필요합니다.',
      '정답: 데드락 4대 조건을 정확히 제시하고 실무 표준 예방법인 Lock Ordering(순환 대기 제거)을 짚었습니다.',
      '오답: `transfer(A, B)`와 `transfer(B, A)`가 동시에 실행되면 스레드 1은 A 점유 후 B 대기, 스레드 2는 B 점유 후 A 대기로 교착합니다.',
      '오답: `Thread.yield()`는 스케줄러 힌트일 뿐 모니터 락 점유를 해제하지 못합니다.',
      '오답: `ReentrantLock`도 그냥 `lock()`을 교차 호출하면 동일하게 데드락이 걸립니다(단 `tryLock(timeout)`으로 회피 로직 작성은 가능).',
    ],
  },
  {
    id: 'q-jmt-05',
    topicId: 'java-multithreading-sync',
    subject: 'java',
    type: 'theory',
    difficulty: 'basic',
    question:
      '`synchronized`와 `java.util.concurrent.locks.ReentrantLock`의 차이 및 선택 기준으로 옳은 것은?',
    options: [
      '`ReentrantLock`은 메서드 블록이 끝나면 JVM이 자동으로 `unlock()` 해 주므로 `finally`가 필요 없다.',
      '`synchronized`는 예외 시 자동 해제되어 간결하지만 타임아웃이나 인터럽트 대기가 불가하며, `ReentrantLock`은 `tryLock(timeout)`·인터럽트 응답이 가능하지만 `finally`에서 수동 `unlock()`이 필수다.',
      '`synchronized`는 재진입이 가능하지만 `ReentrantLock`은 이름과 달리 재진입이 불가능하다.',
      '`ReentrantLock`은 공정성(Fairness) 옵션을 전혀 지원하지 않는다.',
      '성능 경합이 심한 환경에서도 `synchronized`는 `Condition` 변수를 여러 개 분리해 대기열을 나눌 수 있다.',
    ],
    correctIndex: 1,
    explanation:
      '`ReentrantLock`은 이름 그대로 재진입이 가능하며 `tryLock(long timeout, TimeUnit)`, `lockInterruptibly()`, 공정 락 생성자(`new ReentrantLock(true)`), 다중 `Condition`(`newCondition()`) 등 고급 제어를 제공하지만, 반드시 `try { ... } finally { lock.unlock(); }` 패턴을 지켜야 합니다.',
    optionExplanations: [
      '오답: `ReentrantLock`은 자동 해제가 안 되므로 예외가 발생해 `unlock()`을 건너뛰면 모든 스레드가 영구 대기하는 장애가 납니다.',
      '정답: 자동 해제 편의성(`synchronized`) vs 타임아웃·인터럽트 제어 및 수동 해제 의무(`ReentrantLock`)를 정확히 대조했습니다.',
      '오답: `ReentrantLock` 역시 동일 스레드의 중첩 락 획득(Hold Count 관리)을 지원하는 재진입 락입니다.',
      '오답: `new ReentrantLock(true)` 생성자로 먼저 대기한 스레드에게 락을 주는 공정(Fair) 모드를 켤 수 있습니다.',
      '오답: `synchronized` 모니터에는 대기 큐(`wait`/`notifyAll`)가 단 1개뿐이지만 `ReentrantLock`은 여러 `Condition`을 만들어 선택적으로 깨울 수 있습니다.',
    ],
  },
  {
    id: 'q-jmt-06',
    topicId: 'java-multithreading-sync',
    subject: 'java',
    type: 'theory',
    difficulty: 'intermediate',
    question:
      '생산자-소비자 패턴 등에서 `synchronized` 내부에 `obj.wait()`를 사용할 때 `if (!ready)` 대신 `while (!ready)` 루프를 써야 하는 이유는?',
    options: [
      '`while`을 쓰지 않으면 `wait()` 메서드가 컴파일 에러를 발생시키기 때문이다.',
      '신호 없이 깨어나는 Spurious Wakeup이나 `notifyAll()`로 함께 깨어난 다른 소비자가 먼저 자원을 가져갔을 때 조건을 재검증하기 위해서다.',
      '`while` 루프를 사용하면 `synchronized` 락을 해제하지 않고 CPU를 100% 점유하며 대기하기 때문이다.',
      '`wait()`는 호출할 때마다 자동으로 새로운 스레드를 하나 더 생성하기 때문이다.',
      '`if` 문은 `InterruptedException`을 잡을 수 없기 때문이다.',
    ],
    correctIndex: 1,
    explanation:
      'JVM과 OS 스레드 스케줄링 특성상 `notify` 없이도 깨어나는 **Spurious Wakeup(가짜 기상)**이 발생할 수 있고, `notifyAll()` 후 락을 재획득한 시점에 이미 다른 소비자가 조건을 소비해 버렸을 수도 있으므로 반드시 `while (!condition)`으로 조건을 다시 확인해야 합니다.',
    optionExplanations: [
      '오답: `if`도 문법적으로 컴파일되므로 논리 버그가 숨기 쉬운 함정입니다.',
      '정답: Spurious Wakeup 및 깨어난 후 락 경합으로 인한 상태 변화에 대비해 조건을 재검사해야 합니다.',
      '오답: `obj.wait()`는 호출 즉시 모니터 락을 임시 반납하고 `WAITING` 상태로 들어가며 CPU를 점유하지 않습니다.',
      '오답: `wait()`는 현재 스레드를 대기열에 재울 뿐 새 스레드를 만들지 않습니다.',
      '오답: `InterruptedException` 처리는 `try-catch`/`throws` 문제이며 `if`/`while` 선택과 무관합니다.',
    ],
  },
  {
    id: 'q-jmt-07',
    topicId: 'java-multithreading-sync',
    subject: 'java',
    type: 'output-interpretation',
    difficulty: 'intermediate',
    question:
      '다음 멀티스레드 Java 코드 실행 시 항상 보장되는 결과(`mainThreadNameMatch`, `atomicFinal`)로 옳은 것은?',
    codeSnippet: `AtomicInteger atomic = new AtomicInteger(0);
Thread worker = new Thread(() -> {
    System.out.print(Thread.currentThread().getName() + ":");
    for (int i = 0; i < 1000; i++) {
        atomic.incrementAndGet();
    }
}, "worker-1");

String caller = Thread.currentThread().getName(); // "main"
worker.run(); // 주의: start()가 아니라 run() 직접 호출!
System.out.println(caller + ":" + atomic.get());`,
    options: [
      '`worker-1:main:1000` — `run()`이 새 스레드 `worker-1`을 시작하고 완료 전 출력된다.',
      '`main:main:1000` — `run()`은 새 스레드를 만들지 않고 `main` 스레드에서 일반 메서드처럼 동기 실행된다.',
      '`worker-1:main:0` — `join()`이 없어 메인 스레드가 먼저 `0`을 출력한다.',
      '`IllegalThreadStateException`이 발생한다.',
      '`main:main:0` — `AtomicInteger`는 `start()` 없이는 값이 증가하지 않는다.',
    ],
    correctIndex: 1,
    explanation:
      '`worker.start()`가 아니라 `worker.run()`을 호출했으므로 새 OS 스레드 `"worker-1"`은 전혀 생성되지 않고 현재 `main` 스레드가 `Runnable`을 일반 메서드처럼 끝까지 실행합니다. 따라서 두 출력 모두 스레드 이름이 `"main"`이고, 동기 실행이 끝난 뒤 `atomic.get()`은 `1000`을 출력합니다.',
    optionExplanations: [
      '오답: `start()`를 호출해야 `"worker-1"` 스레드가 생성되며 `run()` 직접 호출은 스레드 이름이 `"main"` 그대로입니다.',
      '정답: `run()` 직접 호출로 `main` 스레드에서 순차 실행되어 `main:main:1000`이 출력됩니다.',
      '오답: 동기 메서드 호출이므로 `for` 루프가 모두 끝난 뒤에야 다음 `println` 줄로 넘어갑니다.',
      '오답: `IllegalThreadStateException`은 `start()`를 두 번 호출할 때 발생하며 `run()` 호출로는 발생하지 않습니다.',
      '오답: `AtomicInteger`는 일반 Java 객체이므로 어느 스레드에서 호출하든 정상적으로 증가합니다.',
    ],
  },
  {
    id: 'q-jmt-08',
    topicId: 'java-multithreading-sync',
    subject: 'java',
    type: 'output-interpretation',
    difficulty: 'basic',
    question:
      '다음 운영 장애 스레드 덤프(`Thread.State`) 분석표를 보고 올바른 진단을 고르세요.',
    resultTable: {
      id: 'q-jmt-dump-table',
      title: '스레드 덤프 상태별 관측 결과표',
      sourceLibrary: 'java-concurrent',
      columns: ['스레드 그룹', 'Thread.State', '스택 트레이스 단서', 'CPU 사용률'],
      rows: [
        ['http-nio-8080-exec-1..50', 'BLOCKED', 'waiting to lock <0x7a1> held by exec-3', '0%'],
        ['report-worker-1', 'RUNNABLE', 'while(true) loop inside HashMap.get', '99%'],
        ['pool-2-thread-4', 'WAITING', 'at java.lang.Object.wait() (no timeout)', '0%'],
        ['scheduler-1', 'TIMED_WAITING', 'at java.lang.Thread.sleep(5000)', '0%'],
      ],
      interpretationPoints: [
        'BLOCKED 다발은 락 경합/데드락, RUNNABLE 99%는 무한 루프, WAITING은 무제한 대기를 시사합니다.',
      ],
    },
    options: [
      '`http-nio-8080-exec-1..50` 스레드들은 `Thread.sleep()` 호출 때문에 모두 `BLOCKED` 상태가 되었다.',
      '`http-nio-8080-exec-1..50` 스레드들은 `<0x7a1>` 모니터 락을 쥔 `exec-3`을 기다리는 락 경합 병목(`BLOCKED`) 상태이며, `report-worker-1`은 CPU 99%를 점유한 `RUNNABLE` 무한 루프를 의심해야 한다.',
      '`pool-2-thread-4`는 CPU 99%를 소모하고 있으므로 즉시 `kill`해야 한다.',
      '`scheduler-1`은 다른 스레드의 `synchronized` 락에 걸려 `TIMED_WAITING` 상태가 되었다.',
      '`BLOCKED` 상태의 스레드는 `synchronized`가 아니라 `AtomicInteger` CAS 때문에 발생한 것이다.',
    ],
    correctIndex: 1,
    explanation:
      '스레드 50개가 동시에 `BLOCKED`로 `waiting to lock <0x7a1>`에 걸렸다면 `exec-3`이 해당 모니터 락을 오래 잡고 있거나 데드락에 빠진 병목 상태입니다. 반면 `report-worker-1`이 `RUNNABLE` 상태에서 CPU 99%를 쓴다면 무한 루프나 비스레드 안전 `HashMap` 동시 접근 손상 등을 점검해야 합니다.',
    optionExplanations: [
      '오답: `Thread.sleep()`은 `BLOCKED`가 아니라 `TIMED_WAITING` 상태(`scheduler-1` 행)를 만듭니다.',
      '정답: 모니터 락 경합 병목(`BLOCKED` 다발)과 CPU 폭주 무한 루프(`RUNNABLE` 99%) 원인을 정확히 진단했습니다.',
      '오답: `pool-2-thread-4`는 `WAITING` 상태로 CPU를 0% 사용하고 있으며 유휴 워커 또는 신호 대기 중입니다.',
      '오답: `TIMED_WAITING`은 `sleep(5000)` 등 시간 제한 대기 호출로 진입하며, `synchronized` 락 진입 대기는 `BLOCKED`입니다.',
      '오답: `AtomicInteger`는 락 프리 CAS 스핀을 사용하므로 스레드를 `BLOCKED` 상태로 만들지 않습니다.',
    ],
  },
];
