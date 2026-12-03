import { Prism } from 'prism-react-renderer';

const JAVA_17_KEYWORDS =
  /\b(?:abstract|assert|boolean|break|byte|case|catch|char|class|continue|default|do|double|else|enum|exports|extends|final|finally|float|for|if|implements|import|instanceof|int|interface|long|module|native|new|non-sealed|null|open|opens|package|permits|private|protected|provides|public|record|requires|return|sealed|short|static|strictfp|super|switch|synchronized|this|throw|throws|to|transient|transitive|try|uses|var|void|volatile|while|with|yield)\b/;

let registered = false;

export function ensureJavaPrismLanguage(): void {
  if (registered) return;

  if (!Prism.languages.java && Prism.languages.clike) {
    Prism.languages.java = Prism.languages.extend('clike', {
      keyword: JAVA_17_KEYWORDS,
      number: /\b0b[01_]+\b|\b0x[\da-fA-F_]+(?:\.[\da-fA-F_]+)?p[+-]?\d+\b|\b\d[\d_]*(?:\.[\d_]+)?(?:[eE][+-]?\d+)?[fFdDlL]?\b/,
      operator: /(?:->|::|\+\+|--|&&|\|\||[=!<>]=?|<<=?|>>=?|>>>=?|[+\-*/%&|^]=?|\?|:)/,
    });

    Prism.languages.insertBefore('java', 'string', {
      'triple-quoted-string': {
        pattern: /"""[ \t]*[\r\n][\s\S]*?"""/,
        greedy: true,
        alias: 'string',
      },
      annotation: {
        pattern: /(^|[^.\w])@\w+(?:\.\w+)*/,
        lookbehind: true,
        alias: 'function',
      },
    });
  }

  registered = true;
}
