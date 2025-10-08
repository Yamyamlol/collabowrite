import CustomHelpers from "../editor/CustomHelpers";
const ToolBar = ({ editor }) => {
  const toggleBold = (event) => {
    event.preventDefault();
    CustomHelpers.toggleBoldMark(editor);
  };

  const toggleCode = (event) => {
    event.preventDefault();
    CustomHelpers.toggleCodeBlock(editor);
  };

  return (
    <div>
      <button
        className="bg-gray-100 font-bold rounded-sm p-2 cursor-pointer hover:bg-gray-200" 
        onMouseDown={toggleBold}
      >
        B
      </button>
      <button onMouseDown={toggleCode}>Code Block</button>
    </div>
  );
};

export default ToolBar;
