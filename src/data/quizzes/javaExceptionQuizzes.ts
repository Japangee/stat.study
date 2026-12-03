import type { QuizQuestion } from '@/types/content';

export const javaExceptionQuizzes: QuizQuestion[] = [
  {
    id: 'q-jexc-01',
    topicId: 'java-exceptions-resources',
    subject: 'java',
    type: 'theory',
    difficulty: 'basic',
    question:
      'Java의 `Throwable` 예외 계층 구조와 Checked / Unchecked / Error 분류에 대한 설명으로 옳은 것은?',
    options: [
      '`RuntimeException`은 `Error` 클래스를 직접 상속하므로 복구 불가능한 JVM 시스템 오류에 해당한다.',
      '`Error`와 `RuntimeException` 및 그 하위 클래스는 컴파일러가 `try-catch`나 `throws`를 강제하지 않는 Unchecked 계열이다.',
      '`IOException`과 `SQLException`은 `RuntimeException`의 하위 클래스이므로 `throws` 선언 없이도 호출자에게 자유롭게 전파된다.',
      '애플리케이션 코드에서는 `OutOfMemoryError`를 `catch (Error e)`로 잡아 정상 흐름으로 복구하는 것이 권장된다.',
      '`Throwable`은 인터페이스이므로 예외 클래스는 반드시 `extends Exception`과 `implements Throwable`을 함께 적어야 한다.',
    ],
    correctIndex: 1,
    explanation:
      '`Throwable` 아래 `Error`와 `Exception`이 있으며, `Exception` 중 `RuntimeException` 하위만 Unchecked Exception입니다. `Error`와 `RuntimeException`은 컴파일 타임 강제 검사 대상에서 제외됩니다.',
    optionExplanations: [
      '오답: `RuntimeException`은 `Error`가 아니라 `Exception`의 직계 하위 클래스입니다.',
      '정답: 컴파일러는 Checked Exception(`Exception` 하위 중 `RuntimeException` 제외)만 처리를 강제하며 `Error`와 `RuntimeException`은 Unchecked로 취급합니다.',
      '오답: `IOException`과 `SQLException`은 대표적인 Checked Exception이므로 `try-catch`로 처리하거나 메서드에 `throws`를 명시해야 합니다.',
      '오답: `Error`는 JVM 자원 고갈·스택 오버플로 등 치명적 시스템 오류이므로 애플리케이션 레벨에서 `catch`로 복구하려 해선 안 됩니다.',
      '오답: `Throwable`은 클래스(`java.lang.Throwable`)이며 `Exception`이 이미 `Throwable`을 상속합니다.',
    ],
  },
  {
    id: 'q-jexc-02',
    topicId: 'java-exceptions-resources',
    subject: 'java',
    type: 'theory',
    difficulty: 'intermediate',
    question:
      '실무에서 Checked Exception과 Unchecked Exception(`RuntimeException`)을 선택할 때 고려할 기준과 주의점으로 옳은 것은?',
    options: [
      'Java Stream의 `list.stream().map(x -> ...)` 람다 본문 안에서는 어떤 Checked Exception이든 선언 없이 직접 던질 수 있다.',
      '호출자가 복구할 수 없는 모든 도메인/인프라 오류까지 Checked로 만들면 상위 메서드 시그니처마다 `throws`가 오염되고 람다·트랜잭션 롤백 처리가 불편해지므로, 복구 불가 예외는 `RuntimeException`으로 감싸는 것이 유리하다.',
      'Spring 등 프레임워크의 기본 `@Transactional`은 Checked Exception이 발생했을 때만 롤백하고 `RuntimeException`은 커밋한다.',
      'Checked Exception은 런타임에 스택 트레이스를 생성하지 않아 디버깅 정보를 전혀 남기지 않는다.',
      '입력값 검증 실패(`IllegalArgumentException`)는 반드시 Checked Exception으로 설계해야 호출자가 컴파일 에러로 알 수 있다.',
    ],
    correctIndex: 1,
    explanation:
      '호출부가 대체 경로로 복구할 수 있는 경우에만 Checked를 제한적으로 사용하고, 복구가 불가능한 오류나 저수준 I/O 예외를 도메인 예외로 번역할 때는 `RuntimeException` 하위를 사용하는 것이 `throws` 오염과 람다 제약을 피하는 표준 전략입니다.',
    optionExplanations: [
      '오답: 표준 함수형 인터페이스(`Function`, `Consumer` 등) 메서드 시그니처에 `throws`가 없으므로 람다 내부에서 Checked Exception을 직접 밖으로 던질 수 없습니다.',
      '정답: 복구 불가능한 오류를 `RuntimeException` 계열로 설계하면 불필요한 `throws` 전파를 막고 람다·트랜잭션 롤백 정책과 깔끔하게 어울립니다.',
      '오답: 정반대입니다. 대부분의 트랜잭션 관리자는 기본적으로 Unchecked(`RuntimeException`, `Error`) 발생 시 롤백하고 Checked Exception에서는 기본 롤백하지 않습니다.',
      '오답: Checked와 Unchecked 모두 `Throwable` 하위이므로 동일하게 스택 트레이스를 캡처합니다.',
      '오답: `IllegalArgumentException` 자체가 Java 표준의 대표적인 Unchecked(`RuntimeException`) 예외입니다.',
    ],
  },
  {
    id: 'q-jexc-03',
    topicId: 'java-exceptions-resources',
    subject: 'java',
    type: 'theory',
    difficulty: 'intermediate',
    question:
      '`try-catch-finally` 구문에서 `finally` 블록 내부에 `return` 문을 작성하면 안 되는 가장 치명적인 이유는?',
    options: [
      '`finally` 안에 `return`이 있으면 컴파일러가 즉시 구문 오류를 발생시키기 때문이다.',
      '`try`나 `catch`에서 던진 예외나 정상 반환값을 `finally`의 `return`이 덮어써서 예외가 흔적 없이 삼켜지기 때문이다.',
      '`finally`에서 `return`을 사용하면 `AutoCloseable.close()`가 두 번 호출되기 때문이다.',
      '`try` 블록이 정상 종료될 때는 `finally` 블록 자체가 실행되지 않기 때문이다.',
      '`finally`의 `return`은 메인 스레드를 즉시 강제 종료시키기 때문이다.',
    ],
    correctIndex: 1,
    explanation:
      '`finally`는 정상 종료든 예외 전파든 무조건 실행되므로 그 안에 `return`이 있으면 `try`/`catch`에서 진행 중이던 예외 전파가 중단되고 `finally`의 반환값이 대신 반환되어 장애 원인이 완전히 은폐됩니다.',
    optionExplanations: [
      '오답: 문법적으로는 컴파일이 허용되므로(경고만 발생) 런타임에 조용히 예외를 삼키는 위험한 함정이 됩니다.',
      '정답: `try`/`catch`의 예외와 기존 `return` 값이 `finally`의 `return`으로 덮어써져 예외가 사라집니다.',
      '오답: `try-with-resources`가 아닌 수동 `try-finally`에서는 자동 `close()` 호출이 일어나지 않으며, `return`이 두 번 닫기를 유발하지도 않습니다.',
      '오답: `finally` 블록은 `System.exit()` 등을 제외하면 `try` 정상 종료 및 예외 발생 모두에서 실행됩니다.',
      '오답: 해당 메서드만 반환할 뿐 스레드나 JVM을 종료시키지는 않습니다.',
    ],
  },
  {
    id: 'q-jexc-04',
    topicId: 'java-exceptions-resources',
    subject: 'java',
    type: 'theory',
    difficulty: 'basic',
    question:
      'Java `try-with-resources` 문법과 `AutoCloseable` 리소스 해제 동작에 대한 설명으로 옳은 것은?',
    options: [
      '여러 리소스를 `try (var r1 = ...; var r2 = ...)`로 선언하면 `r1.close()`가 먼저 호출되고 `r2.close()`가 나중에 호출된다(FIFO).',
      '`try-with-resources` 소괄호 안에는 반드시 `java.io.Serializable`을 구현한 객체만 넣을 수 있다.',
      '선언된 리소스는 생성 순서의 **역순(LIFO)**으로 `AutoCloseable.close()`가 호출되며, Java 9+에서는 외부의 effectively final 변수도 `try (r1; r2)` 형태로 넘길 수 있다.',
      '`try` 블록 내부에서 예외가 발생하면 `close()` 메서드는 호출되지 않고 건너뛴다.',
      'Java 7에서는 `try (var r = ...)`처럼 지역 변수 타입 추론 `var`를 함께 쓸 수 있다.',
    ],
    correctIndex: 2,
    explanation:
      '`try-with-resources` 대상 객체는 `AutoCloseable`(또는 그 하위 `Closeable`)을 구현해야 하며, 예외 발생 여부와 상관없이 획득 순서의 역순(LIFO: `r2` -> `r1`)으로 `close()`가 호출됩니다. Java 9부터는 effectively final 변수 직접 전달도 가능합니다.',
    optionExplanations: [
      '오답: 획득(`r1 -> r2`)과 반대로 해제는 의존 관계 안전성을 위해 역순(`r2 -> r1`, LIFO)으로 실행됩니다.',
      '오답: `Serializable`이 아니라 `java.lang.AutoCloseable` 구현체여야 합니다.',
      '정답: 선언 역순(LIFO) 자동 해제와 Java 9+ effectively final 변수 직접 참조를 모두 정확히 설명하고 있습니다.',
      '오답: 예외가 발생하더라도 `close()`는 보장 실행되어 리소스 누수를 방지합니다.',
      '오답: `var` 키워드는 Java 10에 도입되었으며 Java 7에서는 명시적 타입 선언이 필요합니다.',
    ],
  },
  {
    id: 'q-jexc-05',
    topicId: 'java-exceptions-resources',
    subject: 'java',
    type: 'theory',
    difficulty: 'intermediate',
    question:
      '다중 `catch` 블록과 Java 7+ 멀티 캐치(`catch (A | B e)`) 작성 시 컴파일 에러를 유발하는 규칙 위반은?',
    options: [
      '구체적인 하위 예외(`FileNotFoundException`) 블록을 상위 예외(`IOException`) 블록보다 먼저 작성한다.',
      '상속 관계가 없는 두 Checked 예외를 `catch (IOException | SQLException e)`로 함께 잡는다.',
      '상위 예외(`Exception`) 블록을 하위 예외(`IOException`) 블록보다 먼저 배치하거나, 멀티 캐치 `|` 안에 부모-자식 관계의 두 타입을 함께 나열한다.',
      '멀티 캐치 블록의 예외 변수 `e`를 재할당하지 않고 읽기만 수행한다.',
      '하나의 `try` 블록 뒤에 서로 다른 예외를 처리하는 `catch` 블록 3개를 연결한다.',
    ],
    correctIndex: 2,
    explanation:
      '상위 타입이 먼저 오면 뒤따르는 하위 예외 `catch`가 도달 불가능한 코드(Unreachable catch block)가 되어 컴파일 에러가 발생합니다. 또한 멀티 캐치 `A | B`에서도 한쪽이 다른 쪽의 하위 타입이면 중복이므로 컴파일이 거부됩니다.',
    optionExplanations: [
      '오답(컴파일 가능): 구체적인 하위 예외를 먼저 두고 상위 예외를 뒤에 두는 것이 올바른 순서입니다.',
      '오답(컴파일 가능): 서로 상속 관계가 없는 형제/무관 예외는 `|`로 묶어 중복 코드를 줄일 수 있습니다.',
      '정답(컴파일 에러): 도달 불가능한 catch 블록 순서 위반과 멀티 캐치 내 상속 관계 중복 모두 컴파일 에러 원인입니다.',
      '오답(컴파일 가능): 멀티 캐치 매개변수 `e`는 암묵적 `final`이므로 재할당하지 않고 읽기만 하는 것은 정상입니다.',
      '오답(컴파일 가능): 상속 순서만 위에서 아래로 구체적 -> 일반적 순이면 여러 `catch`를 연결할 수 있습니다.',
    ],
  },
  {
    id: 'q-jexc-06',
    topicId: 'java-exceptions-resources',
    subject: 'java',
    type: 'theory',
    difficulty: 'basic',
    question:
      '인프라 계층의 `IOException`을 도메인 예외 `DataPipelineException`으로 번역(Exception Translation)할 때 가장 올바른 구현은?',
    options: [
      '`catch (IOException e) { throw new DataPipelineException(e.getMessage()); }` — 메시지만 복사하고 `e`는 버린다.',
      '`catch (IOException e) { throw new DataPipelineException("파이프라인 처리 실패", e); }` — 생성자 `super(message, cause)`로 원인 예외를 체이닝한다.',
      '`catch (IOException e) { e.printStackTrace(); }` — 예외를 다시 던지지 않고 콘솔 출력만 한다.',
      '`catch (IOException e) { return null; }` — 호출부에서 매번 null 체크를 하도록 유도한다.',
      '`catch (Exception e) {}` — 일시적 네트워크 오류일 수 있으므로 무시한다.',
    ],
    correctIndex: 1,
    explanation:
      '예외를 번역할 때는 반드시 원본 예외(`e`)를 `cause` 인자로 넘겨 체이닝(`super(message, cause)`)해야 상위 계층의 추상화를 유지하면서도 근본 원인 스택 트레이스를 온전히 보존할 수 있습니다.',
    optionExplanations: [
      '오답: `e`를 넘기지 않으면 원래 예외가 발생한 정확한 파일/라인 번호와 중첩 원인이 모두 사라집니다.',
      '정답: 원인 예외 `e`를 `cause`로 연결하면 로그 분석 시 `Caused by: java.io.IOException` 형태로 근본 원인을 추적할 수 있습니다.',
      '오답: `printStackTrace()`만 하고 삼키면 호출자는 작업이 성공한 줄 알고 잘못된 후속 처리를 진행하게 됩니다.',
      '오답: 실패 신호로 예외 대신 `null`을 반환하면 NPE 유발과 오류 원인 손실로 이어집니다.',
      '오답: 빈 `catch` 블록은 장애를 은폐하는 최악의 예외 삼킴 안티패턴입니다.',
    ],
  },
  {
    id: 'q-jexc-07',
    topicId: 'java-exceptions-resources',
    subject: 'java',
    type: 'output-interpretation',
    difficulty: 'advanced',
    question:
      '다음 Java 17 코드에서 `r1` 본문 작업과 `r1.close()`가 모두 예외를 던질 때 콘솔 출력 결과로 옳은 것은?',
    codeSnippet: `class Res implements AutoCloseable {
    private final String id;
    Res(String id) { this.id = id; }
    void run(boolean fail) {
        if (fail) throw new IllegalStateException("body-" + id);
    }
    public void close() {
        System.out.print("close-" + id + " ");
        throw new IllegalStateException("close-" + id);
    }
}

try (var r1 = new Res("1"); var r2 = new Res("2")) {
    r1.run(true);
} catch (IllegalStateException e) {
    System.out.println("| primary=" + e.getMessage() + ", sup=" + e.getSuppressed().length);
}`,
    options: [
      '`close-1 close-2 | primary=close-2, sup=1`',
      '`close-2 close-1 | primary=close-1, sup=1`',
      '`close-2 close-1 | primary=body-1, sup=2`',
      '`close-2 close-1 | primary=body-1, sup=0`',
      '`close-1 | primary=body-1, sup=1`',
    ],
    correctIndex: 2,
    explanation:
      '1) `try` 본문에서 `r1.run(true)`가 `"body-1"` 주 예외를 던집니다. 2) 자동 정리는 선언 역순(LIFO)이므로 `r2.close()`(`close-2 `) 후 `r1.close()`(`close-1 `)가 실행되며 두 `close()` 모두 예외를 던집니다. 3) 주 예외는 본문 예외(`body-1`)가 유지되고 두 개의 `close()` 예외는 모두 `getSuppressed()`에 쌓이므로 `sup=2`가 출력됩니다.',
    optionExplanations: [
      '오답: 해제 순서는 선언 역순(`close-2 close-1`)이며, 주 예외는 `close-2`가 아니라 `try` 본문에서 발생한 `body-1`입니다.',
      '오답: `try-finally`와 달리 `try-with-resources`는 `close()` 예외가 본문 예외를 덮어쓰지 않고 억제 예외로 첨부합니다.',
      '정답: 역순 해제(`close-2 close-1`), 본문 예외 유지(`primary=body-1`), 두 리소스의 close 실패가 모두 억제 예외에 보존(`sup=2`)됩니다.',
      '오답: `r2`와 `r1`의 `close()`가 모두 예외를 던졌으므로 `getSuppressed().length`는 0이 아니라 2입니다.',
      '오답: `r2`도 정상 생성되었으므로 `r2`의 `close()` 역시 반드시 실행됩니다.',
    ],
  },
  {
    id: 'q-jexc-08',
    topicId: 'java-exceptions-resources',
    subject: 'java',
    type: 'output-interpretation',
    difficulty: 'basic',
    question:
      '다음 `try-with-resources` 실행·예외 추적 결과표를 보고 옳게 해석한 것을 고르세요.',
    resultTable: {
      id: 'q-jexc-trace-table',
      title: '리소스 파이프라인 실행 및 예외 보존 추적표',
      sourceLibrary: 'java-io',
      columns: ['단계', '이벤트', '예외 상태'],
      rows: [
        ['1', 'open: reader -> open: writer', '없음'],
        ['2', 'reader.work(true) 실패', 'Primary: IOException("work-failed:reader")'],
        ['3', 'close: writer -> close: reader', 'Suppressed[0]: IOException("close-failed:reader")'],
        ['4', 'catch (IOException e) 번역', 'throw DataPipelineException("...", e)'],
      ],
      interpretationPoints: [
        'LIFO 해제 순서와 Primary/Suppressed 보존 및 cause 체이닝 여부를 함께 확인합니다.',
      ],
    },
    options: [
      '3단계에서 `writer`가 `reader`보다 먼저 닫힌 이유는 `writer`에서 먼저 예외가 발생했기 때문이다.',
      '4단계에서 `DataPipelineException("...", e)`로 던진 뒤 `ex.getCause().getSuppressed()[0]`을 조회하면 `"close-failed:reader"`를 확인할 수 있다.',
      '1단계에서 `reader`와 `writer`를 선언했으므로 3단계에서 `reader`가 먼저 닫히고 `writer`가 나중에 닫혔어야 정상이다.',
      '2단계와 3단계가 모두 실패하면 `DataPipelineException`의 `getCause()`는 `work-failed:reader` 대신 `close-failed:reader`가 된다.',
      '4단계의 `DataPipelineException`이 `RuntimeException` 하위라도 호출자 메서드 시그니처에는 반드시 `throws DataPipelineException`을 선언해야 컴파일된다.',
    ],
    correctIndex: 1,
    explanation:
      '`try-with-resources`는 `reader` → `writer` 획득 역순으로 `writer` → `reader` 순으로 닫고, 주 예외(`work-failed:reader`) 안에 억제 예외(`close-failed:reader`)를 보존합니다. 이 주 예외 `e`를 `DataPipelineException("...", e)`의 `cause`로 넘겼으므로 `ex.getCause().getSuppressed()[0]`에서 `close-failed:reader`를 그대로 조회할 수 있습니다.',
    optionExplanations: [
      '오답: `writer`가 먼저 닫힌 이유는 예외 때문이 아니라 `try(...)`에서 나중에 선언된 리소스부터 역순(LIFO)으로 닫는 규칙 때문입니다.',
      '정답: 주 예외 `e`가 `ex.getCause()`에 연결되어 있고, 그 주 예외 내부에 `Suppressed` 배열이 보존되므로 `ex.getCause().getSuppressed()[0]`으로 조회 가능합니다.',
      '오답: 정반대입니다. 먼저 열린 리소스(`reader`)는 나중에 닫히고 나중에 열린 리소스(`writer`)가 먼저 닫히는 LIFO가 정상입니다.',
      '오답: `try-with-resources`는 본문 예외(`work-failed:reader`)를 주 예외로 유지하고 `close()` 예외는 `Suppressed`에 넣습니다.',
      '오답: `RuntimeException` 하위는 Unchecked Exception이므로 호출부에 `throws` 선언이 강제되지 않습니다.',
    ],
  },
];
