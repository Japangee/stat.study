import type { Topic } from '@/types/content';

export const javaExceptionsResourcesTopic: Topic = {
  id: 'java-exceptions-resources',
  order: 3,
  subject: 'java',
  category: 'java-exception',
  title: '예외 처리 전략과 리소스 관리',
  titleEn: 'Exception Handling Strategy & try-with-resources',
  summary:
    'Throwable 계층(Error, Checked vs Unchecked Exception) 구분, 예외 번역과 원인 체이닝, finally 덮어쓰기 함정, 그리고 try-with-resources의 역순 해제(LIFO)와 Suppressed Exception 보존 원리를 정리합니다.',
  tags: ['Checked vs Unchecked', 'try-with-resources', 'AutoCloseable', 'Suppressed', '예외 체이닝'],
  theory: {
    overview:
      '견고한 Java 애플리케이션의 예외 설계는 "복구 가능성"에 따라 Checked와 Unchecked(RuntimeException)를 구분하고, 파일·DB 커넥션 등 외부 리소스를 예외 발생 여부와 관계없이 누수 없이 해제하는 데 있습니다. Java 7에서 도입된 `try-with-resources`는 단순한 문법 단축을 넘어 본문 예외와 해제 예외가 겹칠 때 발생하는 예외 유실 문제까지 구조적으로 해결합니다.',
    keyPoints: [
      '모든 예외와 오류의 최상위 클래스는 `Throwable`이며, 복구 불가능한 JVM 시스템 오류(`OutOfMemoryError` 등)인 `Error`와 애플리케이션 수준의 `Exception`으로 나뉩니다.',
      '`Exception` 중 `RuntimeException`을 상속하지 않는 예외는 **Checked Exception**(`IOException`, `SQLException`)으로 컴파일러가 `try-catch` 또는 `throws` 선언을 강제합니다.',
      '`RuntimeException` 하위는 **Unchecked Exception**(`IllegalArgumentException`, `NullPointerException`, `IllegalStateException`)으로, 호출부가 복구하기 어려운 프로그래밍 오류나 도메인 규칙 위반에 적합합니다.',
      '`try-with-resources`는 `AutoCloseable`을 구현한 리소스를 선언된 순서의 **역순(LIFO)**으로 `close()`를 자동 호출합니다.',
      '본문(`try`)에서 예외가 발생한 뒤 `close()`에서도 예외가 추가로 발생하면, `try-with-resources`는 **본문 예외를 주 예외(Primary)로 던지고** `close()` 예외는 `getSuppressed()`에 **억제 예외로 보존**합니다.',
    ],
    formulas: [],
    assumptions: [
      'Java 9 이상에서는 `try` 블록 외부에 이미 선언된 effectively final 리소스 참조 변수를 `try (reader; writer)` 형태로 간결하게 넘길 수 있습니다.',
      '다중 `catch` 블록(또는 멀티 캐치 `catch (IOException | SQLException e)`) 작성 시 하위 예외 타입을 먼저 배치해야 하며, 상속 관계에 있는 두 타입을 하나의 멀티 캐치 `|`로 묶을 수 없습니다.',
      '저수준 예외를 도메인 예외로 번역할 때는 반드시 `new CustomException("설명", cause)`처럼 원본 예외(`cause`)를 전달해 스택 트레이스를 보존해야 합니다.',
    ],
    examTraps: [
      {
        id: 'trap-java-finally-return',
        title: 'finally 블록 안의 return / throw가 예외를 삼키는 함정',
        trap: '`try`나 `catch`에서 예외를 던지거나 값을 반환한 뒤 정리 목적으로 `finally`에 `return`이나 `close()` 예외를 두어도 안전하다고 생각합니다.',
        correction:
          '`finally` 블록 내부에서 `return`을 실행하면 `try`/`catch`에서 던져진 예외와 반환값이 완전히 무시(덮어쓰기)됩니다. 전통적 `try-finally`에서 `close()`가 예외를 던져도 본문 예외가 유실되므로 반드시 `try-with-resources`를 써야 합니다.',
      },
      {
        id: 'trap-java-suppressed-direction',
        title: 'try-with-resources 주 예외 vs 억제 예외(Suppressed) 방향 혼동',
        trap: '`try` 본문에서 예외 A가 나고 자동 `close()`에서 예외 B가 나면 나중에 발생한 B가 메인으로 던져지고 A가 Suppressed된다고 착각합니다.',
        correction:
          '기존 `try-finally`와 정반대로, `try-with-resources`는 **가장 먼저 발생한 본문 예외 A를 주 예외**로 유지하고, 정리 단계에서 발생한 `close()` 예외 B를 `A.addSuppressed(B)`로 첨부합니다.',
      },
      {
        id: 'trap-java-swallow-checked',
        title: '빈 catch 블록(예외 삼킴) 및 무분별한 Checked Exception 남발',
        trap: 'Checked Exception 처리를 귀찮아해 `catch (Exception e) {}`로 비워 두거나 모든 비즈니스 예외를 Checked로 만듭니다.',
        correction:
          '빈 `catch`는 장애 원인을 은폐하는 최악의 안티패턴입니다. 또한 호출자가 복구할 수 없는 예외를 Checked로 만들면 상위 계층마다 `throws`가 오염되고 람다/스트림 내부에서 직접 던질 수 없게 됩니다.',
      },
      {
        id: 'trap-java-catch-order',
        title: '다중 catch 블록 순서 오류 및 멀티 캐치 상속 제약',
        trap: '`catch (Exception e)`를 먼저 작성하고 아래에 `catch (IOException e)`를 두어 상세 처리를 시도합니다.',
        correction:
          '상위 클래스 `Exception`이 모든 하위 예외를 이미 포괄하므로 뒤에 오는 `IOException` 블록에 도달할 수 없어 컴파일 에러가 발생합니다. 반드시 구체적인 하위 예외부터 상위에 배치해야 합니다.',
      },
    ],
    nuanceComparisons: [
      {
        id: 'nuance-java-checked-unchecked',
        leftLabel: 'Checked Exception (`Exception` 직계)',
        rightLabel: 'Unchecked Exception (`RuntimeException`)',
        difference:
          'Checked는 컴파일 타임에 예외 처리(`try-catch`/`throws`)를 강제해 API 계약을 명시하지만 호출부 결합도와 람다 제약이 큽니다. Unchecked는 강제 선언 없이 런타임에 전파되며 트랜잭션 롤백과 궁합이 좋습니다.',
        whenToUse:
          '호출자가 재시도·대체 파일 선택 등 실질적으로 복구할 수 있는 I/O 경계에는 Checked를, 검증 실패·비즈니스 규칙 위반·래핑된 인프라 오류에는 Unchecked를 사용합니다.',
      },
      {
        id: 'nuance-java-finally-twr',
        leftLabel: '전통적 `try-catch-finally`',
        rightLabel: '`try-with-resources` (`AutoCloseable`)',
        difference:
          '`try-finally`는 중첩 null 체크가 번거롭고 `finally`에서 예외가 발생하면 `try` 본문 예외가 덮어써져 유실됩니다. `try-with-resources`는 LIFO 역순 해제를 자동화하고 `close()` 예외를 `Suppressed`로 보존합니다.',
        whenToUse:
          '`AutoCloseable`을 구현한 모든 I/O·네트워크·락(래퍼) 리소스는 예외 없이 `try-with-resources`를 사용합니다.',
      },
      {
        id: 'nuance-java-swallow-chain',
        leftLabel: '예외 삼킴 / `e.getMessage()`만 재포장',
        rightLabel: '예외 체이닝 (`new CustomEx(msg, e)`)',
        difference:
          '새 예외를 만들 때 원인 예외 `e`를 전달하지 않으면 근본 원인(Root Cause) 스택 트레이스가 잘려 디버깅이 불가능해집니다. `cause`를 함께 넘기면 계층 추상화와 디버깅 정보를 모두 보존합니다.',
        whenToUse:
          '하위 기술 예외(`SQLException`, `IOException`)를 상위 도메인 예외로 변환(Exception Translation)할 때는 항상 원인 `e`를 생성자에 넘깁니다.',
      },
    ],
  },
  java: {
    snippets: [
      {
        id: 'java-twr-lifo-suppressed',
        title: 'try-with-resources 역순 해제(LIFO) 및 getSuppressed() 확인',
        library: 'java-io',
        description:
          '두 개의 AutoCloseable 리소스가 선언 역순으로 닫히는 과정과 본문/close 동시 예외 시 억제 예외 보존을 확인합니다.',
        code: `public class TryWithResourcesDemo {
    static class ManagedConn implements AutoCloseable {
        private final String name;
        private final boolean failClose;

        ManagedConn(String name, boolean failClose) {
            this.name = name;
            this.failClose = failClose;
            System.out.println("open: " + name);
        }

        void query(boolean failQuery) {
            if (failQuery) {
                throw new IllegalStateException("query failed on " + name);
            }
        }

        @Override
        public void close() {
            System.out.println("close: " + name);
            if (failClose) {
                throw new IllegalStateException("close failed on " + name);
            }
        }
    }

    public static void main(String[] args) {
        try (var first = new ManagedConn("DB-First", true);
             var second = new ManagedConn("Cache-Second", false)) {
            first.query(true);
        } catch (IllegalStateException primary) {
            System.out.println("Primary    = " + primary.getMessage());
            for (Throwable sup : primary.getSuppressed()) {
                System.out.println("Suppressed = " + sup.getMessage());
            }
        }
    }
}`,
        notes: [
          '출력 순서: open: DB-First -> open: Cache-Second -> close: Cache-Second -> close: DB-First (선언의 역순 LIFO).',
          'Primary 예외는 본문에서 던진 "query failed on DB-First"이며, close 중 발생한 예외는 Suppressed 배열에 들어갑니다.',
        ],
      },
      {
        id: 'java-exception-translation-finally',
        title: '예외 번역(Chaining)과 finally return 함정 비교',
        library: 'java-core',
        description:
          '저수준 Checked 예외를 원인 보존 Unchecked 예외로 번역하는 패턴과, finally의 return이 예외를 덮어버리는 위험을 보여줍니다.',
        code: `import java.io.IOException;

public class ExceptionStrategyDemo {
    public static class StorageAccessException extends RuntimeException {
        public StorageAccessException(String message, Throwable cause) {
            super(message, cause); // 원인 예외(cause) 스택 트레이스 보존
        }
    }

    static String dangerousFinallyReturn() {
        try {
            throw new IllegalArgumentException("원래 발생한 중요 예외");
        } finally {
            // 안티패턴: finally의 return이 위 예외를 완전히 삼켜버림
            return "ignored-exception-fallback";
        }
    }

    static void readOrThrow() {
        try {
            throw new IOException("disk read timeout");
        } catch (IOException e) {
            throw new StorageAccessException("설정 파일 로딩 실패", e);
        }
    }

    public static void main(String[] args) {
        System.out.println(dangerousFinallyReturn()); // 예외 없이 문자열 반환됨(위험)
        try {
            readOrThrow();
        } catch (StorageAccessException ex) {
            System.out.println("wrapped=" + ex.getMessage() + ", cause=" + ex.getCause().getMessage());
        }
    }
}`,
        notes: [
          'finally 블록에서는 절대 return이나 제어 흐름 점프(break/continue)를 사용하지 마세요.',
          'StorageAccessException은 RuntimeException을 상속하므로 호출부에 불필요한 throws IOException을 전파하지 않습니다.',
        ],
      },
    ],
    resultTables: [
      {
        id: 'java-twr-trace-table',
        title: 'try-with-resources 실행·해제 순서 및 예외 추적 결과표',
        sourceLibrary: 'java-io',
        description:
          '`first`(DB-First)와 `second`(Cache-Second) 두 리소스를 열고 `first.query()` 및 `first.close()`가 모두 실패할 때의 추적표입니다.',
        columns: ['단계', '실행 이벤트', '예외 상태', '비고'],
        rows: [
          ['1', 'open: DB-First -> open: Cache-Second', '없음', 'try(...) 선언 순서대로 획득'],
          ['2', 'first.query(true) 실행', 'Primary: query failed', 'try 본문 실행 중단'],
          ['3', 'close: Cache-Second -> close: DB-First', 'Suppressed: close failed', '획득 역순(LIFO) 자동 해제'],
          ['4', 'catch (IllegalStateException primary)', 'getSuppressed().length == 1', '주 예외 + 억제 예외 모두 보존'],
        ],
        interpretationPoints: [
          '리소스 해제는 반드시 생성 순서의 역순(LIFO)으로 일어나므로 `second`가 먼저 닫히고 `first`가 나중에 닫힙니다.',
          '`try-finally`였다면 마지막 `close()` 예외가 `query()` 예외를 덮어써 장애 원인이 사라졌겠지만, `try-with-resources`는 두 예외를 모두 보존합니다.',
        ],
      },
      {
        id: 'java-exception-decision-table',
        title: 'Throwable 계층별 분류 및 실무 처리 기준표',
        sourceLibrary: 'java-core',
        description: '예외 종류에 따른 컴파일 검사 여부와 권장 대응 전략 정리표입니다.',
        columns: ['분류', '상위 타입', '컴파일 강제', '대표 예시', '권장 처리 전략'],
        rows: [
          ['Error', 'java.lang.Error', '아니오', 'OutOfMemoryError, StackOverflowError', 'catch 복구 시도 금지 (프로세스/설계 점검)'],
          ['Checked', 'Exception (non-Runtime)', '예 (throws/catch)', 'IOException, TimeoutException', '복구·재시도 가능 시 처리, 아니면 Unchecked로 번역'],
          ['Unchecked', 'RuntimeException', '아니오', 'IllegalArgumentException, NPE', '입력 검증/불변식 위반 시 즉시 fail-fast'],
        ],
        interpretationPoints: [
          '`Error`는 JVM 자체의 치명적 자원 고갈 신호이므로 애플리케이션 `catch`로 억지로 복구하려 하면 안 됩니다.',
          'Checked 예외를 도메인 계층까지 끌어올리지 않으려면 인프라 경계에서 `cause`를 포함한 커스텀 `RuntimeException`으로 번역하는 전략이 효과적입니다.',
        ],
      },
    ],
  },
  practiceMissions: [
    {
      id: 'mission-java-twr-exception-pipeline',
      title: 'try-with-resources LIFO 해제 & 예외 체이닝/Suppressed 보존 구현',
      difficulty: 'intermediate',
      description:
        '`MockResource`가 `AutoCloseable`을 구현하도록 수정하고, `DataPipelineException`에 원인 예외(`cause`) 체이닝을 추가한 뒤, `runPipeline`을 수동 `finally` 대신 `try-with-resources`로 리팩토링하여 본문 예외 유실 없이 `Suppressed` 예외까지 보존하세요.',
      starterCode: `import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

public class Main {
    // TODO 1: cause를 보존하는 RuntimeException 하위 예외 생성자(String message, Throwable cause)를 추가하세요.
    static class DataPipelineException extends RuntimeException {
        DataPipelineException(String message) {
            super(message);
        }
    }

    // TODO 2: AutoCloseable을 구현해 try-with-resources에서 자동 해제되도록 하세요.
    static class MockResource {
        private final String name;
        private final boolean failOnClose;
        private final List<String> logs;

        MockResource(String name, boolean failOnClose, List<String> logs) {
            this.name = name;
            this.failOnClose = failOnClose;
            this.logs = logs;
            logs.add("open:" + name);
        }

        void work(boolean failWork) throws IOException {
            if (failWork) {
                throw new IOException("work-failed:" + name);
            }
            logs.add("work:" + name);
        }

        public void close() throws IOException {
            logs.add("close:" + name);
            if (failOnClose) {
                throw new IOException("close-failed:" + name);
            }
        }
    }

    // TODO 3: try-with-resources를 사용해 reader -> writer 순으로 열고 역순(LIFO) 해제하며,
    // IOException을 cause를 포함한 DataPipelineException으로 번역해 던지세요.
    public static void runPipeline(boolean failWork, boolean failClose, List<String> logs) {
        MockResource reader = null;
        MockResource writer = null;
        try {
            reader = new MockResource("reader", failClose, logs);
            writer = new MockResource("writer", false, logs);
            reader.work(failWork);
            writer.work(false);
        } catch (IOException e) {
            throw new DataPipelineException("Pipeline execution failed");
        } finally {
            // 안티패턴: 수동 close 순서/예외 덮어쓰기 위험
            try {
                if (reader != null) reader.close();
                if (writer != null) writer.close();
            } catch (IOException ignored) {}
        }
    }

    public static void main(String[] args) {
        List<String> okLogs = new ArrayList<>();
        runPipeline(false, false, okLogs);
        System.out.println("okLogs=" + okLogs);

        List<String> failLogs = new ArrayList<>();
        try {
            runPipeline(true, true, failLogs);
        } catch (DataPipelineException ex) {
            Throwable cause = ex.getCause();
            System.out.println("primary=" + (cause != null ? cause.getMessage() : "null"));
            System.out.println("suppressedCount=" + (cause != null ? cause.getSuppressed().length : 0));
            if (cause != null && cause.getSuppressed().length > 0) {
                System.out.println("suppressed0=" + cause.getSuppressed()[0].getMessage());
            }
            System.out.println("failLogs=" + failLogs);
        }
    }
}`,
      testCases: [
        {
          id: 'tc-u3-lifo',
          name: 'try-with-resources 역순(LIFO) 리소스 해제',
          input: 'runPipeline(false, false, okLogs)',
          expectedOutput: '[open:reader, open:writer, work:reader, work:writer, close:writer, close:reader]',
          scenario: 'reader가 먼저 열리고 writer가 나중에 열렸을 때 close는 반드시 writer -> reader 역순이어야 합니다.',
        },
        {
          id: 'tc-u3-suppressed',
          name: '본문 예외(Primary) + close 예외(Suppressed) + Chaining 보존',
          input: 'runPipeline(true, true, failLogs)',
          expectedOutput: 'primary=work-failed:reader, suppressedCount=1, suppressed0=close-failed:reader',
          scenario: 'work 예외가 cause의 주 예외로 보존되고 close 예외는 cause.getSuppressed()[0]으로 남아야 합니다.',
        },
      ],
      validationRules: [
        {
          id: 'rule-u3-autocloseable',
          label: 'MockResource의 AutoCloseable 구현',
          pattern: 'class\\s+MockResource\\s+implements\\s+AutoCloseable',
          feedback: '`MockResource` 선언에 `implements AutoCloseable`을 추가해 `try-with-resources` 대상이 되게 하세요.',
        },
        {
          id: 'rule-u3-chaining-ctor',
          label: '원인 예외(cause)를 전달하는 DataPipelineException 생성자',
          pattern: 'DataPipelineException\\s*\\(\\s*String\\s+\\w+\\s*,\\s*Throwable\\s+\\w+\\s*\\)[\\s\\S]*?super\\s*\\([^)]*,[^)]*\\)',
          feedback: '`DataPipelineException(String message, Throwable cause)` 생성자에서 `super(message, cause)`를 호출하세요.',
        },
        {
          id: 'rule-u3-twr-block',
          label: 'try-with-resources 구문 사용 (reader & writer)',
          pattern: 'try\\s*\\([\\s\\S]*?MockResource[\\s\\S]*?MockResource[\\s\\S]*?\\)',
          feedback: '수동 `finally` 해제 대신 `try (var reader = ...; var writer = ...)` 구문을 사용하세요.',
        },
        {
          id: 'rule-u3-wrap-cause',
          label: 'catch 블록에서 원인 예외 e를 포함한 예외 번역',
          pattern: 'new\\s+DataPipelineException\\s*\\([^,]+,\\s*\\w+\\s*\\)',
          feedback: '`catch (IOException e)` 블록에서 `throw new DataPipelineException("...", e);`로 원인 예외를 체이닝하세요.',
        },
      ],
      solutionCode: `import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

public class Main {
    static class DataPipelineException extends RuntimeException {
        DataPipelineException(String message, Throwable cause) {
            super(message, cause);
        }
    }

    static class MockResource implements AutoCloseable {
        private final String name;
        private final boolean failOnClose;
        private final List<String> logs;

        MockResource(String name, boolean failOnClose, List<String> logs) {
            this.name = name;
            this.failOnClose = failOnClose;
            this.logs = logs;
            logs.add("open:" + name);
        }

        void work(boolean failWork) throws IOException {
            if (failWork) {
                throw new IOException("work-failed:" + name);
            }
            logs.add("work:" + name);
        }

        @Override
        public void close() throws IOException {
            logs.add("close:" + name);
            if (failOnClose) {
                throw new IOException("close-failed:" + name);
            }
        }
    }

    public static void runPipeline(boolean failWork, boolean failClose, List<String> logs) {
        try (var reader = new MockResource("reader", failClose, logs);
             var writer = new MockResource("writer", false, logs)) {
            reader.work(failWork);
            writer.work(false);
        } catch (IOException e) {
            throw new DataPipelineException("Pipeline execution failed", e);
        }
    }

    public static void main(String[] args) {
        List<String> okLogs = new ArrayList<>();
        runPipeline(false, false, okLogs);
        System.out.println("okLogs=" + okLogs);

        List<String> failLogs = new ArrayList<>();
        try {
            runPipeline(true, true, failLogs);
        } catch (DataPipelineException ex) {
            Throwable cause = ex.getCause();
            System.out.println("primary=" + (cause != null ? cause.getMessage() : "null"));
            System.out.println("suppressedCount=" + (cause != null ? cause.getSuppressed().length : 0));
            if (cause != null && cause.getSuppressed().length > 0) {
                System.out.println("suppressed0=" + cause.getSuppressed()[0].getMessage());
            }
            System.out.println("failLogs=" + failLogs);
        }
    }
}`,
      solutionExplanation:
        '`MockResource`가 `AutoCloseable`을 구현하고 `try (var reader = ...; var writer = ...)`를 사용하면 `finally` 블록 없이도 `writer` → `reader` 역순(LIFO)으로 자동 `close()`됩니다. 본문 `work()`와 `close()`가 동시에 실패할 때도 주 예외(`work-failed:reader`)와 억제 예외(`close-failed:reader`)가 모두 `cause` 안에 보존되며, `DataPipelineException(message, e)`를 통해 스택 트레이스까지 온전히 전달됩니다.',
    },
  ],
};
