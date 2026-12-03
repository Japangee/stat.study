import type { QuizQuestion } from '@/types/content';

export const javaCollectionsQuizzes: QuizQuestion[] = [
  {
    id: 'q-jcol-01',
    topicId: 'java-collections-hashmap',
    subject: 'java',
    type: 'theory',
    difficulty: 'basic',
    question:
      '`ArrayList`와 `LinkedList`의 내부 구조 및 실무 성능 특성에 대한 설명으로 옳은 것은?',
    options: [
      '`LinkedList`는 포인터로 연결되어 있어 임의 인덱스 조회(`get(i)`)가 `ArrayList`와 동일하게 $O(1)$이다.',
      '`ArrayList`는 연속된 `Object[]` 배열을 사용하므로 인덱스 조회가 $O(1)$이며 CPU 캐시 지역성이 높아 순회와 끝 삽입에서 대부분 `LinkedList`보다 빠르다.',
      '`ArrayList`는 내부 배열 용량이 꽉 찰 때마다 크기를 정확히 1칸씩만 늘려 메모리를 아낀다.',
      '양쪽 끝에서 원소를 넣고 빼는 큐(Queue/Deque) 구현에는 `ArrayDeque`보다 `LinkedList`가 항상 메모리와 속도 면에서 유리하다.',
      '`ArrayList`에 `null` 원소를 추가하면 즉시 `NullPointerException`이 발생한다.',
    ],
    correctIndex: 1,
    explanation:
      '`ArrayList`는 연속 메모리 배열(`Object[]`)을 사용해 인덱스 임의 접근이 $O(1)$이고 캐시 지역성이 뛰어나며 용량 초과 시 약 1.5배로 확장합니다. `LinkedList`는 요소마다 노드 객체를 할당하고 순회 시 포인터를 따라가야 하므로 메모리 오버헤드가 크고 캐시 효율이 낮습니다.',
    optionExplanations: [
      '오답: `LinkedList`의 `get(i)`는 앞에서부터(또는 뒤에서부터) 링크를 따라가야 하므로 $O(N)$이 걸립니다.',
      '정답: 연속 배열 배치와 노드 객체 할당 부재 덕분에 일반적인 조회, 순회, 끝 추가에서는 `ArrayList`가 `LinkedList`보다 훨씬 유리합니다.',
      '오답: `ArrayList`는 매번 1칸씩 늘리지 않고 기존 용량의 1.5배(`oldCapacity + (oldCapacity >> 1)`)로 확장해 분할 상환 $O(1)$ 삽입 성능을 냅니다.',
      '오답: 원형 배열 기반 `ArrayDeque`가 노드 객체 할당이 없어 `LinkedList`보다 Deque 성능과 메모리 효율이 모두 우수합니다.',
      '오답: `ArrayList`와 `LinkedList` 모두 `null` 원소 저장을 허용합니다.',
    ],
  },
  {
    id: 'q-jcol-02',
    topicId: 'java-collections-hashmap',
    subject: 'java',
    type: 'theory',
    difficulty: 'intermediate',
    question:
      'Java 8+ `HashMap`에서 해시 충돌이 발생한 단일 버킷이 연결 리스트에서 Red-Black Tree로 **트리화(Treeify)**되기 위한 조건으로 옳은 것은?',
    options: [
      '전체 테이블 크기와 관계없이 한 버킷의 노드 수가 8개 이상이 되면 즉시 트리화된다.',
      '단일 버킷 노드 수가 `TREEIFY_THRESHOLD(8)` 이상이고, **동시에** 전체 버킷 배열 용량이 `MIN_TREEIFY_CAPACITY(64)` 이상일 때 트리화된다.',
      '한 번 트리화된 버킷은 노드가 0개가 될 때까지 절대 다시 연결 리스트로 환원(Untreeify)되지 않는다.',
      'Load Factor 기본값인 `0.75`에 도달하면 모든 버킷이 일괄적으로 Red-Black Tree로 전환된다.',
      '키의 `hashCode()`가 모두 동일하고 `Comparable`을 구현하지 않은 경우에도 항상 $O(1)$ 성능을 유지한다.',
    ],
    correctIndex: 1,
    explanation:
      'Java 8+ `HashMap`은 버킷 노드 수가 8개 이상이더라도 전체 테이블 배열 크기가 64 미만(`MIN_TREEIFY_CAPACITY = 64`)이면 트리화 대신 테이블을 2배 리사이징해 버킷 분산을 먼저 시도합니다. 또한 리사이징 등으로 버킷 노드가 6개 이하(`UNTREEIFY_THRESHOLD = 6`)가 되면 다시 연결 리스트로 되돌아갑니다.',
    optionExplanations: [
      '오답: 테이블 용량이 64 미만(예: 16, 32)일 때는 노드 8개가 모여도 트리화하지 않고 테이블 리사이징을 먼저 수행합니다.',
      '정답: 버킷 길이 >= 8과 테이블 전체 용량 >= 64 두 조건을 모두 충족해야 Red-Black Tree로 전환됩니다.',
      '오답: 노드 수가 `UNTREEIFY_THRESHOLD(6)` 이하로 줄어들면 메모리 절약을 위해 다시 연결 리스트로 환원됩니다.',
      '오답: Load Factor(`0.75`)는 전체 요소 수가 `capacity * 0.75`를 넘을 때 테이블 용량을 2배로 늘리는 리사이징 기준입니다.',
      '오답: 모든 키의 `hashCode()`가 같고 `Comparable`도 미구현이면 트리 비교도 완전 동률 시 타이브레이커(`identityHashCode`)를 쓰더라도 최악 성능이 $O(\\log N)$이 되며 $O(1)$은 아닙니다.',
    ],
  },
  {
    id: 'q-jcol-03',
    topicId: 'java-collections-hashmap',
    subject: 'java',
    type: 'theory',
    difficulty: 'intermediate',
    question:
      '커스텀 클래스를 `HashMap`의 키로 사용할 때 **가변(Mutable) 필드**를 `hashCode()`에 포함하면 발생하는 문제로 옳은 것은?',
    options: [
      '`put(key, val)` 이후 키 객체의 필드를 setter로 변경하면 `HashMap`이 자동으로 노드를 새 버킷으로 이동시켜 준다.',
      '삽입 시점의 `hashCode()` 버킷에 노드가 남아 있는 상태에서 키 필드가 변경되면 `map.get(key)`가 다른 버킷을 탐색하여 `null`을 반환하고 해당 엔트리를 찾지 못한다.',
      '가변 키 필드를 변경하는 순간 `ConcurrentModificationException`이 즉시 발생한다.',
      '`equals()`만 올바르면 `hashCode()`가 변경되더라도 `HashMap` 조회에는 전혀 지장이 없다.',
      '키 필드가 변경되면 JVM 가비지 컬렉터가 즉시 `HashMap` 전체를 비운다.',
    ],
    correctIndex: 1,
    explanation:
      '`HashMap`은 `put()` 시점에 계산된 해시 버킷 인덱스에 노드를 저장할 뿐, 키 객체 내부 필드 변경을 감시하지 않습니다. 따라서 `hashCode()`에 영향을 주는 필드가 바뀌면 `get()`이나 `remove()` 시 엉뚱한 버킷을 찾게 되어 `null`을 반환합니다.',
    optionExplanations: [
      '오답: `HashMap`은 키 객체의 내부 상태 변화를 감지해 자동 재해싱하지 않습니다.',
      '정답: 변경된 필드로 계산한 새 버킷에는 노드가 없으므로 `get(key)`는 `null`을 반환하고 기존 노드는 삭제도 안 된 채 메모리에 남습니다.',
      '오답: `ConcurrentModificationException`은 컬렉션 구조(`modCount`) 변경 중 순회할 때 발생하며 키 필드 setter 호출로 발생하지 않습니다.',
      '오답: `HashMap`은 버킷 위치 결정 시 `hashCode()`를 먼저 쓰므로 `hashCode()`가 달라지면 `equals()` 호출 단계에 도달하지 못합니다.',
      '오답: GC가 `HashMap`을 비우는 일은 없으며 오히려 찾지도/지우지도 못하는 메모리 누수 원인이 됩니다.',
    ],
  },
  {
    id: 'q-jcol-04',
    topicId: 'java-collections-hashmap',
    subject: 'java',
    type: 'theory',
    difficulty: 'basic',
    question:
      '`HashMap`, `LinkedHashMap`, `TreeMap`의 특성과 `null` 키 허용 여부를 비교한 설명으로 옳은 것은?',
    options: [
      '`TreeMap`은 Red-Black Tree 기반이므로 `null` 키를 1개 허용하고 맨 앞에 정렬한다.',
      '`HashMap`은 삽입 순서를 항상 보장하지만, `LinkedHashMap`은 키의 오름차순으로 정렬한다.',
      '`HashMap`과 `LinkedHashMap`은 `null` 키를 1개 허용하고 평균 $O(1)$ 조회를 제공하며(각각 순서 무보장 / 삽입·접근 순서 유지), `TreeMap`은 $O(\\log N)$ 정렬 탐색을 제공하지만 기본적으로 `null` 키를 허용하지 않는다.',
      '세 구현체 모두 내부적으로 `synchronized`가 적용되어 멀티스레드 환경에서 동시 쓰기가 안전하다.',
      '`LinkedHashMap`은 조회 성능을 위해 해시 테이블을 전혀 사용하지 않고 연결 리스트만 사용한다.',
    ],
    correctIndex: 2,
    explanation:
      '`HashMap`은 순서 보장 없이 가장 빠른 평균 $O(1)$ 조회를 제공하며 `null` 키 1개를 허용합니다. `LinkedHashMap`은 여기에 이중 연결 리스트를 더해 순서를 유지하고, `TreeMap`은 비교 정렬 트리이므로 `null` 키 비교 시 `NullPointerException`이 발생합니다.',
    optionExplanations: [
      '오답: `TreeMap`은 키 비교(`compareTo`/`compare`)가 필요하므로 기본 상태에서 `null` 키를 넣으면 `NullPointerException`이 발생합니다.',
      '오답: `HashMap`은 버킷 인덱스와 리사이징에 따라 순회 순서가 바뀔 수 있고, `LinkedHashMap`이 삽입(또는 접근) 순서를 유지하며, 키 오름차순 정렬은 `TreeMap`입니다.',
      '정답: 순서 보장/정렬 방식, 시간복잡도, `null` 키 허용 여부를 정확히 대조했습니다.',
      '오답: 세 클래스 모두 비동기 구현체이며 멀티스레드 동시 쓰기에는 `ConcurrentHashMap` 또는 `ConcurrentSkipListMap`을 사용해야 합니다.',
      '오답: `LinkedHashMap`은 `HashMap`을 상속해 해시 버킷 조회($O(1)$)와 이중 연결 리스트 순서 유지를 결합한 자료구조입니다.',
    ],
  },
  {
    id: 'q-jcol-05',
    topicId: 'java-collections-hashmap',
    subject: 'java',
    type: 'theory',
    difficulty: 'intermediate',
    question:
      '컬렉션을 반복문으로 순회하면서 조건에 맞는 원소를 삭제하려 할 때 발생하는 `ConcurrentModificationException`과 올바른 해결책은?',
    options: [
      '`for-each` 루프 안에서 `list.remove(item)`을 호출하면 항상 안전하게 삭제된다.',
      '`for-each` 순회 도중 컬렉션의 `remove()`를 직접 호출하면 `Iterator`의 `expectedModCount`와 컬렉션 `modCount`가 어긋나 예외가 발생하므로, `Iterator.remove()` 또는 `Collection.removeIf()`를 사용해야 한다.',
      '일반 `for (int i = 0; i < list.size(); i++)` 루프에서 정방향으로 `list.remove(i)`를 호출하면 인덱스 밀림 없이 모든 요소가 검사된다.',
      '`ConcurrentModificationException`은 오직 2개 이상의 스레드가 동시에 접근할 때만 발생한다.',
      '예외를 피하려면 `List.of()`로 만든 리스트에서 `.remove()`를 호출해야 한다.',
    ],
    correctIndex: 1,
    explanation:
      '단일 스레드라도 `for-each` 내부의 `Iterator`는 `modCount` 변경을 추적(Fail-fast)하다가 외부 `list.remove()`가 일어나면 다음 `next()`에서 `ConcurrentModificationException`을 던집니다. `list.removeIf(predicate)`나 `Iterator.remove()`는 내부적으로 `expectedModCount`를 갱신해 안전합니다.',
    optionExplanations: [
      '오답: `for-each` 안에서 `list.remove()`를 호출하는 것이 `ConcurrentModificationException`을 일으키는 대표적인 안티패턴입니다.',
      '정답: Fail-fast `modCount` 불일치를 피하기 위해 `Collection.removeIf()` 또는 `Iterator.remove()`를 사용해야 합니다.',
      '오답: 정방향 인덱스 루프에서 `remove(i)`를 하면 뒤 요소가 앞으로 당겨지면서 바로 다음 요소를 건너뛰는 인덱스 스킵 버그가 생깁니다.',
      '오답: 단일 스레드 루프 내 수정에서도 `expectedModCount != modCount`가 되어 동일하게 발생합니다.',
      '오답: `List.of()`는 불변 리스트이므로 `.remove()` 호출 시 `UnsupportedOperationException`이 발생합니다.',
    ],
  },
  {
    id: 'q-jcol-06',
    topicId: 'java-collections-hashmap',
    subject: 'java',
    type: 'theory',
    difficulty: 'basic',
    question:
      '`Arrays.asList("A", "B")`와 `List.of("A", "B")`의 차이점을 옳게 설명한 것은?',
    options: [
      '둘 다 크기 변경(`.add`/`.remove`)뿐 아니라 요소 교체(`.set`)까지 허용한다.',
      '둘 다 `null` 요소를 저장할 수 있다.',
      '`Arrays.asList()`는 `.add`/`.remove`가 불가한 고정 크기지만 `.set()` 수정과 `null` 요소는 허용하고, `List.of()`는 `.set()`도 불가한 완전 불변이며 `null`을 허용하지 않는다.',
      '`Arrays.asList()`로 만든 리스트에서 `.set(0, "Z")`를 호출해도 원본 배열은 절대 바뀌지 않는다.',
      '`List.of()`는 `ArrayList` 인스턴스를 반환하므로 `.sort()`로 제자리 정렬이 가능하다.',
    ],
    correctIndex: 2,
    explanation:
      '`Arrays.asList()`는 원본 배열을 감싸는 고정 크기 뷰이므로 `.set()`으로 요소를 바꿀 수 있고(원본 배열도 반영) `null`도 허용합니다. 반면 Java 9+ `List.of()`는 구조적 불변 리스트로 `.add`/`.remove`/`.set` 모두 예외가 나며 `null` 입력 시 `NullPointerException`이 발생합니다.',
    optionExplanations: [
      '오답: `List.of()`는 `.set()` 호출 시 `UnsupportedOperationException`이 발생합니다.',
      '오답: `List.of()`는 `null` 요소를 전달받으면 생성 시점에 `NullPointerException`을 던집니다.',
      '정답: 고정 크기 가변 뷰(`Arrays.asList`)와 완전 불변 + null 불허(`List.of`)의 핵심 차이를 정확히 짚고 있습니다.',
      '오답: `Arrays.asList(arr)`는 배열을 백킹(backing)으로 쓰기 때문에 `.set(0, "Z")` 호출 시 `arr[0]`도 `"Z"`로 바뀝니다.',
      '오답: `List.of()`는 불변 컬렉션 구현체(`ImmutableCollections`)를 반환하므로 `.sort()` 호출 시 `UnsupportedOperationException`이 발생합니다.',
    ],
  },
  {
    id: 'q-jcol-07',
    topicId: 'java-collections-hashmap',
    subject: 'java',
    type: 'output-interpretation',
    difficulty: 'intermediate',
    question:
      '다음 Java 코드를 실행했을 때 콘솔 출력 결과(`s1`, `s2`, `arr0`)로 옳은 것은?',
    codeSnippet: `record Key(String id) {}

Map<Key, String> map = new HashMap<>();
map.put(new Key("k1"), "FIRST");
map.put(new Key("k1"), "SECOND");
String s1 = map.size() + ":" + map.get(new Key(new String("k1")));

String[] raw = {"A", "B"};
List<String> fixed = Arrays.asList(raw);
fixed.set(0, "Z");
String s2 = raw[0];

System.out.println(s1 + "|" + s2);`,
    options: [
      '`2:SECOND|A`',
      '`1:SECOND|Z`',
      '`1:FIRST|Z`',
      '`2:null|A`',
      '`UnsupportedOperationException` 발생',
    ],
    correctIndex: 1,
    explanation:
      '`record Key(String id)`는 값 기반 `equals`와 `hashCode`를 자동 생성하므로 두 번째 `put(new Key("k1"), "SECOND")`가 기존 엔트리를 덮어써 `map.size()`는 `1`, 조회 결과는 `"SECOND"`가 됩니다. 또한 `Arrays.asList(raw)`는 `raw` 배열과 직접 연결되어 있으므로 `fixed.set(0, "Z")` 실행 시 `raw[0]`도 `"Z"`로 변경됩니다.',
    optionExplanations: [
      '오답: `record`의 값 기반 `equals`/`hashCode` 때문에 동일 키로 판단되어 크기는 1이고 `raw[0]`은 `"Z"`로 바뀝니다.',
      '정답: `Key("k1")` 덮어쓰기로 `1:SECOND`, `Arrays.asList` 백킹 배열 연동으로 `raw[0]=Z`가 되어 `1:SECOND|Z`가 출력됩니다.',
      '오답: `HashMap.put`은 동일 키가 이미 있으면 기존 값을 새 값(`"SECOND"`)으로 교체합니다.',
      '오답: `record`는 `equals`/`hashCode`를 자동 구현하므로 `new Key(new String("k1"))` 조회가 정상 성공합니다.',
      '오답: `Arrays.asList()`는 크기 변경(`.add`/`.remove`)만 막을 뿐 `.set()`은 정상 동작합니다.',
    ],
  },
  {
    id: 'q-jcol-08',
    topicId: 'java-collections-hashmap',
    subject: 'java',
    type: 'output-interpretation',
    difficulty: 'basic',
    question:
      '다음 `HashMap` `equals`/`hashCode` 계약 위반 추적표를 보고 옳게 해석한 것을 고르세요.',
    resultTable: {
      id: 'q-jcol-trace-table',
      title: 'HashMap 키 계약 준수 여부별 get(k2) 추적표',
      sourceLibrary: 'java-collections',
      columns: ['구현 상태', 'hashCode() 일치', 'equals() 결과', 'map.get(k2)'],
      rows: [
        ['equals + hashCode 미구현', '아니오', 'false', 'null'],
        ['equals만 구현 (hashCode 누락)', '아니오', 'true', 'null'],
        ['put 후 키 필드 setter 변경', '아니오 (버킷 이동)', '불일치', 'null'],
        ['final 필드 + equals/hashCode 구현', '예', 'true', '"VALUE"'],
      ],
      interpretationPoints: [
        'HashMap 조회는 hashCode 버킷 탐색 후 버킷 내부에서만 equals를 호출합니다.',
      ],
    },
    options: [
      '두 번째 행에서 `equals()`가 `true`인데도 `map.get(k2)`가 `null`인 이유는 `hashCode()`가 달라 `k1`과 다른 버킷을 탐색했기 때문이다.',
      '세 번째 행의 문제를 해결하려면 `equals()` 메서드만 `synchronized`로 선언하면 된다.',
      '첫 번째 행에서는 버킷 탐색 후 `equals()`가 `false`를 반환하므로 예외 `NoSuchElementException`이 발생한다.',
      '네 번째 행의 경우에도 키를 `HashMap`에 넣으려면 키 클래스가 반드시 `Comparable` 인터페이스를 구현해야 한다.',
      '두 번째 행처럼 `equals()`만 구현해도 테이블 용량이 64 이상으로 트리화되면 정상 조회된다.',
    ],
    correctIndex: 0,
    explanation:
      '`HashMap.get(key)`는 우선 `key.hashCode()` 기반 버킷 인덱스로 점프한 뒤 그 버킷 안에 있는 노드들과 `equals()`를 비교합니다. 따라서 두 번째 행처럼 `hashCode()`가 다르면 버킷 자체를 잘못 찾아가므로 `equals()`가 `true`여도 `null`이 반환됩니다.',
    optionExplanations: [
      '정답: 해시코드가 불일치하면 `k1`이 저장된 버킷을 찾지 못해 `equals()` 비교 기회조차 얻지 못하고 `null`을 반환합니다.',
      '오답: 세 번째 행은 동기화 문제가 아니라 키 필드 가변성(`setter`)으로 인해 해시값이 바뀐 문제이므로 키 필드를 `final` 불변으로 만들어야 합니다.',
      '오답: `HashMap.get()`은 키가 없을 때 예외를 던지지 않고 `null`을 반환합니다.',
      '오답: `Comparable` 구현이 필수인 것은 정렬 트리 기반 `TreeMap`이며 `HashMap`은 `equals`/`hashCode`만 사용합니다.',
      '오답: 트리화가 되더라도 먼저 `hashCode()`로 버킷을 찾은 뒤 트리 탐색을 수행하므로 `hashCode()` 불일치 문제는 해결되지 않습니다.',
    ],
  },
];
