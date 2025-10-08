import React, { useCallback, useMemo } from "react";
import { createEditor, Editor, Element, Transforms } from "slate";
import { useState } from "react";
import { Slate, Editable, withReact } from "slate-react";
import DefaultElement from "./DefaultElement";
import CodeElement from "./CodeElement";
import Leaf from "./Leaf";
import CustomHelpers from "./CustomHelpers";
import ToolBar from "../ui/ToolBar";

const EditorWindow = () => {
  const savedContent = localStorage.getItem("content");
  const initialValue = useMemo(
    () =>
      JSON.parse(savedContent) || [
        {
          type: "paragraph",
          children: [{ text: "A line of text in a paragraph." }],
        },
      ],
    []
  );
  const [editor] = useState(() => withReact(createEditor()));

  const renderElement = useCallback((props) => {
    switch (props.element.type) {
      case "code":
        return <CodeElement {...props} />;
      default:
        return <DefaultElement {...props} />;
    }
  }, []);

  const renderLeaf = useCallback((props) => {
    return <Leaf {...props} />;
  }, []);

  const toggleBold = (event) => {
    event.preventDefault();
    CustomHelpers.toggleBoldMark(editor);
  };

  const toggleCode = (event) => {
    event.preventDefault();
    CustomHelpers.toggleCodeBlock(editor);
  };

  const keyHandler = (event) => {
    if (!event.ctrlKey) return;
    switch (event.key) {
      case "`": {
        toggleCode(event);
        break;
      }
      case "b": {
        toggleBold(event);
        break;
      }
    }
  };

  const save = (value) => {
    localStorage.setItem("content", JSON.stringify(value));
    console.log("Saved:", value);
  };

  return (
    <Slate editor={editor} initialValue={initialValue} onChange={save}>
      <ToolBar editor={editor} />
      <Editable
        renderElement={renderElement}
        renderLeaf={renderLeaf}
        onKeyDown={keyHandler}
        placeholder="Enter some text..."
      />
    </Slate>
  );
};

export default EditorWindow;
