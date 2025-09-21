import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { coy } from "react-syntax-highlighter/dist/esm/styles/prism";

const CodeBlock = ({ language, code }) => {
  return (
    <SyntaxHighlighter language={language} style={coy}>
      {code}
    </SyntaxHighlighter>
  );
};

export default CodeBlock;
