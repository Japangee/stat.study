import type { Topic } from '@/types/content';

export const javaCollectionsHashMapTopic: Topic = {
  id: 'java-collections-hashmap',
  order: 4,
  subject: 'java',
  category: 'java-collections',
  title: '컬렉션 프레임워크 내부 동작',
  titleEn: 'Collections Internals: ArrayList, HashMap Treeification & equals/hashCode',
  summary:
    'ArrayList vs LinkedList의 메모리·캐시 지역성 차이, HashMap의 버킷 해싱·리사이징(Load Factor 0.75)·Java 8+ 트리화 조건(8/64), equals/hashCode 규약 및 가변 키·fail-fast 함정을 정리합니다.',
  tags: ['ArrayList', 'HashMap 트리화', 'equals/hashCode', '가변 키 함정', 'removeIf'],
  theory: {
    overview:
      'Java 컬렉션 프레임워크의 성능을 좌우하는 핵심은 내부 자료구조의 시간복잡도와 메모리 접근 패턴입니다. `ArrayList`는 연속 배열 기반의 높은 CPU 캐시 지역성 덕분에 대부분의 순회·조회·끝 삽입에서 `LinkedList`보다 월등히 빠르며, `HashMap`은 버킷 배열의 2의 거듭제곱 크기 유지와 Java 8+ Red-Black Tree 전환을 통해 최악의 해시 충돌 상황에서도 $O(\\log N)$ 탐색 성능을 방어합니다.',
    keyPoints: [
      '`ArrayList`는 내부 `Object[]` 배열을 사용해 인덱스 임의 접근이 $O(1)$이며, 용량 초과 시 약 1.5배(`oldCapacity + (oldCapacity >> 1)`)로 배열을 재할당합니다. 중간 삽입/삭제는 배열 복사(`System.arraycopy`)로 인해 $O(N)$이 소요됩니다.',
      '`HashMap`은 기본 초기 용량 16, Load Factor `0.75`를 사용하며 요소 수가 `capacity * 0.75` 임계치를 넘으면 버킷 배열을 2배로 확장(Resize)하고 재해싱합니다. 키 해시값에는 `(h = key.hashCode()) ^ (h >>> 16)` 보조 해시를 적용해 상위 비트도 버킷 인덱스에 반영합니다.',
      'Java 8+ `HashMap`은 단일 버킷 연결 리스트 노드 수가 **8개 이상**(`TREEIFY_THRESHOLD = 8`)이면서 **전체 테이블 용량이 64 이상**(`MIN_TREEIFY_CAPACITY = 64`)일 때만 Red-Black Tree로 트리화(Treeify)해 조회를 $O(N)$에서 $O(\\log N)$으로 개선합니다(노드 수가 6 이하로 줄면 다시 리스트로 환원).',
      '동등성 규약상 `a.equals(b)`가 `true`이면 `a.hashCode() == b.hashCode()`가 반드시 성립해야 합니다. 반대로 `hashCode()`가 같더라도 `equals()`가 `false`일 수 있으며 이를 해시 충돌(Hash Collision)이라고 합니다.',
      '`for-each` 반복문 순회 중 컬렉션의 `.remove()`를 직접 호출하면 `modCount` 불일치를 감지한 **Fail-fast Iterator**가 `ConcurrentModificationException`을 발생시킵니다. 안전한 제거에는 `Iterator.remove()`나 `Collection.removeIf()`를 사용해야 합니다.',
    ],
    formulas: [],
    assumptions: [
      '`HashMap`은 `null` 키를 1개 허용(버킷 0번 고정)하고 `null` 값도 여러 개 저장할 수 있지만, 정렬 트리 기반 `TreeMap`은 비교(`Comparator`/`Comparable`)가 필요해 기본적으로 `null` 키를 허용하지 않고 `NullPointerException`을 던집니다.',
      '`HashMap`의 `hashCode()` 계산에 포함되는 필드가 삽입 이후 변경(가변 키, Mutable Key)되면 새로운 해시 버킷을 탐색하게 되어 `map.get(key)`가 `null`을 반환하거나 메모리 누수가 발생합니다.',
      '`HashMap`은 스레드 안전하지 않으므로 멀티스레드 동시 수정 시에는 `ConcurrentHashMap`(버킷 CAS + `synchronized`)을 사용해야 합니다.',
    ],
    examTraps: [
      {
        id: 'trap-jcol-treeify-64',
        title: 'HashMap 트리화 임계치(8)만 알고 용량(64) 조건을 놓치는 함정',
        trap: '한 버킷에 노드가 8개 쌓이면 테이블 크기와 무관하게 무조건 Red-Black Tree로 변환된다고 생각합니다.',
        correction:
          '버킷 노드 수 `>= 8` (`TREEIFY_THRESHOLD`)이어도 전체 테이블 배열 크기(`capacity`)가 `64` (`MIN_TREEIFY_CAPACITY`) 미만이면 트리화 대신 **테이블 2배 리사이징**을 먼저 수행해 버킷을 분산시킵니다.',
      },
      {
        id: 'trap-jcol-mutable-key',
        title: 'equals()만 구현하거나 가변(Mutable) 필드를 HashMap 키로 쓰는 함정',
        trap: '커스텀 키 객체의 필드를 `put()` 이후 setter로 수정해도 동일 객체 참조이므로 `map.get(key)`가 값을 찾아줄 것이라 착각합니다.',
        correction:
          '`HashMap`은 `put()` 시점의 `hashCode()`로 결정된 버킷에 노드를 저장합니다. 이후 `hashCode()`에 관여하는 필드가 바뀌면 `get()`이 다른 버킷을 뒤져 `null`을 반환하므로 키 필드는 반드시 `final` 불변으로 설계하고 `equals`/`hashCode`를 함께 구현해야 합니다.',
      },
      {
        id: 'trap-jcol-cme-foreach',
        title: 'for-each 루프 내 list.remove() 호출과 Fail-fast 예외 함정',
        trap: '`for (String s : list) { if (cond) list.remove(s); }`가 매번 정상 동작하거나 항상 예외 없이 요소를 지운다고 생각합니다.',
        correction:
          '`for-each`는 내부적으로 `Iterator`를 사용하며 `expectedModCount != modCount`가 되는 다음 `next()` 호출 시 `ConcurrentModificationException`이 발생합니다. 조건부 삭제는 `list.removeIf(...)` 또는 `it.remove()`를 사용해야 합니다.',
      },
      {
        id: 'trap-jcol-aslist-listof',
        title: 'Arrays.asList() vs List.of() 가변성·null 허용 혼동 함정',
        trap: '`Arrays.asList("A", "B")`와 `List.of("A", "B")`가 완전히 동일한 불변 리스트를 반환한다고 생각합니다.',
        correction:
          '`Arrays.asList()`는 원본 배열과 연결된 고정 크기 리스트라 `.add()`/`.remove()`는 `UnsupportedOperationException`이지만 `.set(0, "Z")` 수정과 `null` 요소는 허용됩니다. 반면 Java 9+ `List.of()`는 `.set()`까지 금지된 완전 불변 리스트이며 `null` 요소 삽입 시 `NullPointerException`을 던집니다.',
      },
    ],
    nuanceComparisons: [
      {
        id: 'nuance-jcol-arraylist-linkedlist',
        leftLabel: '`ArrayList` (동적 연속 배열)',
        rightLabel: '`LinkedList` (이중 연결 리스트)',
        difference:
          '`ArrayList`는 연속 메모리 배치로 CPU 캐시 적중률이 높고 인덱스 조회가 $O(1)$이며 노드 래퍼 객체 메모리가 없습니다. `LinkedList`는 요소마다 `Node`(prev/next/item) 객체를 할당해 메모리 사용량이 크고 인덱스 조회가 $O(N)$입니다.',
        whenToUse:
          '일반적인 리스트·순회·정렬에는 거의 항상 `ArrayList`를 사용하고, 양쪽 끝 큐(Queue/Deque) 연산이 필요할 때는 `LinkedList`보다 `ArrayDeque`가 더 빠릅니다.',
      },
      {
        id: 'nuance-jcol-map-variants',
        leftLabel: '`HashMap` vs `LinkedHashMap`',
        rightLabel: '`TreeMap` (정렬 이진 탐색 트리)',
        difference:
          '`HashMap`은 순서 보장 없이 $O(1)$ 평균 성능을 제공하며 `LinkedHashMap`은 이중 연결 리스트를 추가해 삽입 순서(또는 LRU 접근 순서)를 유지합니다. `TreeMap`은 Red-Black Tree로 키를 자동 정렬($O(\\log N)$)하며 `null` 키를 허용하지 않습니다.',
        whenToUse:
          '단순 고속 키 조회에는 `HashMap`, 순서 유지/LRU 캐시에는 `LinkedHashMap`, 범위 탐색(`subMap`, `ceilingKey`)·키 정렬이 필요할 때는 `TreeMap`을 선택합니다.',
      },
      {
        id: 'nuance-jcol-equals-hashcode',
        leftLabel: '`equals()` (논리적 동등성)',
        rightLabel: '`hashCode()` (해시 버킷 위치)',
        difference:
          '`hashCode()`는 해시 테이블에서 후보 버킷을 $O(1)$로 좁히는 정수 요약값이고, `equals()`는 동일 버킷 내 후보들 중 진짜 동등한 객체인지 정확히 판별합니다.',
        whenToUse:
          '`equals()`를 오버라이드하는 모든 값 객체/키 클래스는 `Objects.equals()`와 `Objects.hash()`를 조합해 `hashCode()`도 반드시 함께 재정의해야 합니다.',
      },
    ],
  },
  java: {
    snippets: [
      {
        id: 'java-composite-key-hashmap',
        title: '복합 키(TenantOrderKey) equals/hashCode 구현과 가변 키 함정 비교',
        library: 'java-collections',
        description:
          '불변 필드 기반의 복합 키 클래스가 HashMap 조회에서 일관성을 유지하는 방식과 가변 키 사용 시 조회 실패 사례를 확인합니다.',
        code: `import java.util.HashMap;
import java.util.Map;
import java.util.Objects;

public class HashMapKeyDemo {
    static final class TenantOrderKey {
        private final String tenantId;
        private final long orderId;

        TenantOrderKey(String tenantId, long orderId) {
            this.tenantId = Objects.requireNonNull(tenantId);
            this.orderId = orderId;
        }

        @Override
        public boolean equals(Object o) {
            if (this == o) return true;
            if (!(o instanceof TenantOrderKey other)) return false;
            return orderId == other.orderId && Objects.equals(tenantId, other.tenantId);
        }

        @Override
        public int hashCode() {
            return Objects.hash(tenantId, orderId);
        }
    }

    public static void main(String[] args) {
        Map<TenantOrderKey, String> statusMap = new HashMap<>();
        statusMap.put(new TenantOrderKey("acme", 1001L), "PAID");

        // 다른 인스턴스이지만 논리적 필드 값이 같으므로 정상 조회
        String status = statusMap.get(new TenantOrderKey(new String("acme"), 1001L));
        System.out.println("status = " + status); // PAID
    }
}`,
        notes: [
          'Java 16+ record(record TenantOrderKey(String tenantId, long orderId) {})를 사용하면 위 equals/hashCode와 불변 필드를 자동으로 생성합니다.',
          '만약 일반 class에 setter를 열어 두고 put() 후 tenantId나 orderId를 바꾸면 해시 버킷이 어긋나 get()이 null을 반환합니다.',
        ],
      },
      {
        id: 'java-safe-removal-and-list-factories',
        title: 'removeIf 안전 삭제 vs Arrays.asList() / List.of() 차이 확인',
        library: 'java-collections',
        description:
          'Fail-fast ConcurrentModificationException을 피하는 removeIf 패턴과 Arrays.asList vs List.of의 동작 차이를 비교합니다.',
        code: `import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

public class SafeCollectionDemo {
    public static void main(String[] args) {
        List<String> keys = new ArrayList<>(List.of("tmp-1", "keep-2", "tmp-3"));
        // 안전: Iterator.remove()를 내부적으로 호출해 modCount 동기화
        keys.removeIf(k -> k.startsWith("tmp-"));
        System.out.println("after removeIf = " + keys); // [keep-2]

        List<String> fixedMutable = Arrays.asList("A", "B", null); // null 허용, 크기 고정
        fixedMutable.set(0, "Z"); // 성공 -> ["Z", "B", null]
        System.out.println("Arrays.asList set = " + fixedMutable);

        List<String> immutable = List.of("A", "B"); // null 불가, set()도 불가
        System.out.println("List.of = " + immutable);
    }
}`,
        notes: [
          'Arrays.asList는 원본 배열을 뷰로 감싸므로 fixedMutable.set(0, "Z") 시 원본 배열 요소도 함께 바뀝니다.',
          'List.of()에 null을 넣거나 .set()/.add()를 호출하면 각각 NullPointerException / UnsupportedOperationException이 발생합니다.',
        ],
      },
    ],
    resultTables: [
      {
        id: 'java-collection-complexity-table',
        title: '주요 컬렉션 자료구조 복잡도 및 제약 비교표',
        sourceLibrary: 'java-collections',
        description:
          'List와 Map 핵심 구현체의 시간복잡도, 정렬/순서 보장, null 키 허용 여부를 정리한 표입니다.',
        columns: ['구현체', '조회 / 탐색', '끝 삽입 / 삭제', '순서·정렬', 'null 키/원소'],
        rows: [
          ['ArrayList', '인덱스 O(1) / 검색 O(N)', '평균 O(1) (리사이징 O(N))', '삽입 순서 유지', 'null 허용'],
          ['LinkedList', '인덱스 O(N)', '양끝 O(1) / 중간 탐색 O(N)', '삽입 순서 유지', 'null 허용'],
          ['HashMap', '평균 O(1) / 최악 O(log N)', '평균 O(1)', '순서 보장 안 함', 'null 키 1개 허용'],
          ['LinkedHashMap', '평균 O(1)', '평균 O(1)', '삽입(또는 접근) 순서', 'null 키 1개 허용'],
          ['TreeMap', 'O(log N)', 'O(log N)', '키 정렬 (Red-Black Tree)', 'null 키 불가 (NPE)'],
        ],
        interpretationPoints: [
          'Java 8+ `HashMap`은 버킷 길이 >= 8이고 테이블 용량 >= 64일 때 Red-Black Tree로 전환되므로 해시 충돌이 극심해도 최악 조회가 $O(\\log N)$으로 제한됩니다.',
          '`TreeMap`은 비교 기준(`Comparable` 또는 `Comparator`) 호출 중 `null`을 역참조하므로 `null` 키 삽입 시 즉시 `NullPointerException`이 발생합니다.',
        ],
      },
      {
        id: 'java-hashmap-contract-trace-table',
        title: 'HashMap equals/hashCode 계약 준수 여부별 실행 추적표',
        sourceLibrary: 'java-collections',
        description:
          '동일한 필드 값을 가진 두 키 객체 `k1`, `k2`로 `put(k1, "V")` 후 `get(k2)`를 호출했을 때의 결과 비교표입니다.',
        columns: ['구현 상태', 'hashCode() 일치', 'equals() 결과', 'map.get(k2) 결과', '원인 진단'],
        rows: [
          ['equals + hashCode 모두 미구현', '아니오 (주소 기반)', 'false', 'null (실패)', 'Object 기본 참조 동일성만 비교'],
          ['equals만 구현 (hashCode 누락)', '아니오 (다른 버킷)', 'true', 'null (실패)', '다른 버킷 탐색으로 equals 호출조차 못 함'],
          ['put 후 키 필드 setter 변경', '아니오 (버킷 이동)', '변경 후 불일치', 'null (실패)', '가변 키로 인해 저장된 버킷 탐색 실패'],
          ['final 필드 + equals/hashCode 정석 구현', '예 (동일 버킷)', 'true', '"V" (성공)', '동일 버킷 탐색 후 equals 통과'],
        ],
        interpretationPoints: [
          '`HashMap`은 먼저 `hashCode()`로 버킷 인덱스를 계산하므로, `equals()`만 재정의하고 `hashCode()`를 빼먹으면 버킷 단계에서 이미 탐색이 빗나갑니다.',
          '키 객체는 가능한 불변(`final` 필드 또는 `record`)으로 만들어 삽입 후 해시코드가 절대 변하지 않도록 보장해야 합니다.',
        ],
      },
    ],
  },
  practiceMissions: [
    {
      id: 'mission-java-collections-key-removal',
      title: '복합 키(TenantKey) equals/hashCode 구현 및 안전 컬렉션 정리',
      difficulty: 'intermediate',
      description:
        '`TenantKey` 클래스에 `equals()`와 `hashCode()`를 올바르게 구현해 서로 다른 인스턴스라도 `(tenantId, shardNo)`가 같으면 `HashMap`에서 정상 조회되도록 만들고, `removeByPrefix`가 `ConcurrentModificationException` 없이 동작하도록 수정하세요.',
      starterCode: `import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;

public class Main {
    static final class TenantKey {
        private final String tenantId;
        private final int shardNo;

        TenantKey(String tenantId, int shardNo) {
            this.tenantId = Objects.requireNonNull(tenantId);
            this.shardNo = shardNo;
        }

        public String tenantId() { return tenantId; }
        public int shardNo() { return shardNo; }

        // TODO 1: equals(Object o)와 hashCode()를 오버라이드하여 논리적 동등성과 해시 규약을 지키세요.
    }

    // TODO 2: for-each 중 remove()로 발생하는 ConcurrentModificationException을 removeIf 등으로 수정하세요.
    public static void removeByPrefix(List<String> keys, String prefix) {
        for (String key : keys) {
            if (key.startsWith(prefix)) {
                keys.remove(key);
            }
        }
    }

    public static void main(String[] args) {
        Map<TenantKey, String> shardRoutes = new HashMap<>();
        shardRoutes.put(new TenantKey("acme", 1), "db-east-1");
        shardRoutes.put(new TenantKey("beta", 2), "db-west-2");

        String found = shardRoutes.get(new TenantKey(new String("acme"), 1));
        System.out.println("route=" + found);
        System.out.println("size=" + shardRoutes.size());

        List<String> logs = new ArrayList<>(List.of("tmp-1", "keep-2", "tmp-3"));
        removeByPrefix(logs, "tmp-");
        System.out.println("logs=" + logs);
    }
}`,
      testCases: [
        {
          id: 'tc-u4-hashmap-key',
          name: '복합 키 동등성 기반 HashMap 조회',
          input: 'shardRoutes.get(new TenantKey(new String("acme"), 1))',
          expectedOutput: 'route=db-east-1, size=2',
          scenario: 'new String("acme")로 다른 참조를 넘겨도 equals와 hashCode가 일치하여 db-east-1을 조회해야 합니다.',
        },
        {
          id: 'tc-u4-safe-remove',
          name: '반복 순회 중 안전 삭제 (ConcurrentModificationException 방지)',
          input: 'removeByPrefix(["tmp-1", "keep-2", "tmp-3"], "tmp-")',
          expectedOutput: 'logs=[keep-2]',
          scenario: '예외 없이 tmp- 접두어 요소를 모두 제거해야 합니다.',
        },
      ],
      validationRules: [
        {
          id: 'rule-u4-equals-override',
          label: 'TenantKey에 equals(Object) 오버라이드 구현',
          pattern: 'public\\s+boolean\\s+equals\\s*\\(\\s*Object\\s+\\w+\\s*\\)',
          feedback: '`TenantKey` 내부에 `public boolean equals(Object o)` 메서드를 정의하고 `tenantId`와 `shardNo`를 비교하세요.',
        },
        {
          id: 'rule-u4-hashcode-override',
          label: 'TenantKey에 hashCode() 오버라이드 구현 (Objects.hash)',
          pattern: 'public\\s+int\\s+hashCode\\s*\\(\\s*\\)[\\s\\S]*?Objects\\.hash',
          feedback: '`equals()`와 짝을 이루도록 `public int hashCode()`에서 `Objects.hash(tenantId, shardNo)`를 반환하세요.',
        },
        {
          id: 'rule-u4-safe-remove',
          label: 'removeIf 또는 Iterator.remove()를 사용한 안전 삭제',
          pattern: '\\.removeIf\\s*\\(|Iterator<[^>]*>[\\s\\S]*?\\.remove\\s*\\(\\s*\\)',
          feedback: '`for-each` 내부 `keys.remove(key)`를 제거하고 `keys.removeIf(...)` 또는 `Iterator.remove()`로 변경하세요.',
        },
      ],
      solutionCode: `import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;

public class Main {
    static final class TenantKey {
        private final String tenantId;
        private final int shardNo;

        TenantKey(String tenantId, int shardNo) {
            this.tenantId = Objects.requireNonNull(tenantId);
            this.shardNo = shardNo;
        }

        public String tenantId() { return tenantId; }
        public int shardNo() { return shardNo; }

        @Override
        public boolean equals(Object o) {
            if (this == o) return true;
            if (!(o instanceof TenantKey other)) return false;
            return shardNo == other.shardNo && Objects.equals(tenantId, other.tenantId);
        }

        @Override
        public int hashCode() {
            return Objects.hash(tenantId, shardNo);
        }
    }

    public static void removeByPrefix(List<String> keys, String prefix) {
        keys.removeIf(key -> key.startsWith(prefix));
    }

    public static void main(String[] args) {
        Map<TenantKey, String> shardRoutes = new HashMap<>();
        shardRoutes.put(new TenantKey("acme", 1), "db-east-1");
        shardRoutes.put(new TenantKey("beta", 2), "db-west-2");

        String found = shardRoutes.get(new TenantKey(new String("acme"), 1));
        System.out.println("route=" + found);
        System.out.println("size=" + shardRoutes.size());

        List<String> logs = new ArrayList<>(List.of("tmp-1", "keep-2", "tmp-3"));
        removeByPrefix(logs, "tmp-");
        System.out.println("logs=" + logs);
    }
}`,
      solutionExplanation:
        '`TenantKey`의 필드를 `private final`로 고정하고 `equals(Object)`와 `hashCode()`(`Objects.hash(tenantId, shardNo)`)를 함께 오버라이드하여 동일 값 인스턴스가 항상 같은 해시 버킷에서 동등성 비교를 통과하도록 했습니다. 또한 `keys.removeIf(...)`는 내부적으로 `Iterator` 상태를 안전하게 갱신하므로 `ConcurrentModificationException`을 원천 차단합니다.',
    },
  ],
};
