import { RootState } from "@/redux/store";
import React, { useRef, useState } from "react";
import ContentEditable from "react-contenteditable";
import sanitizeHtml from "sanitize-html";
import { useSelector } from "react-redux";

const EditableMessage = () => {
  const startDate = useSelector<RootState>((state) => state.auction.startDate);
  const startTime = useSelector<RootState>((state) => state.auction.startTime);
  const videoContent = useSelector<RootState>(
    (state) => state.auction.videoContent
  ) as string;

  const subContent = useSelector<RootState, string[]>(
    (state) => state.auction.subContent
  );

  const originMessage = `
    Watch me create a new song live on Inception on <span style="color: red; user-select: none"> ${startDate} </span> at <span style="color: red; user-select: none"> ${startTime} </span> <span style="color: blue; user-select: none; cursor: pointer;"> #Live </span>, <span style="color: blue">#${videoContent}</span> , ${subContent
    .map((item) => `<span style="color: blue">#${item}</span>`)
    .join(
      ", "
    )} <span style="color: blue"># </span>I will be auctioning [digital video collectibles], [IP rights to the digital video collectibles], and [IP rights to the song]
  `;

  const contentEditable = useRef(null);
  const [content, setContent] = useState(originMessage);
  const [isEditing, setIsEditing] = useState(false);

  const sanitizeConf = {
    allowedTags: ["b", "i", "a", "p"],
    allowedAttributes: { a: ["href"] },
  };

  const sanitize = (htmlContent: string) => {
    return sanitizeHtml(htmlContent, sanitizeConf); // Sanitize the content when saving
  };

  const handleChange = (evt: any) => {
    setContent(evt.target.value);
  };

  const handleRevert = () => {
    setContent(originMessage); // Revert content to original message
  };

  const handleEditToggle = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    const sanitizedContent = sanitize(content); // Sanitize the edited content
    setContent(sanitizedContent); // Save sanitized content
    setIsEditing(false); // Exit editing mode
  };
  return (
    <div className="flex gap-1">
      {isEditing ? (
        <div>
          <ContentEditable
            innerRef={contentEditable}
            html={content}
            disabled={false}
            onChange={handleChange}
            tagName="article"
            className="editable p-3 outline-orange-200"
          />
          <div className="flex gap-2 mt-5">
            <button
              onClick={handleRevert}
              className="text-cyan-600 font-medium text-base px-4 py-1 rounded-lg border border-cyan-300"
            >
              Revert to Original Message
            </button>
            <button
              onClick={handleSave}
              className="text-red-600 font-medium text-base px-4 py-1 rounded-lg border border-red-300"
            >
              Save
            </button>
          </div>
        </div>
      ) : (
        <div>
          <div dangerouslySetInnerHTML={{ __html: content }} />
          <div className="flex gap-2 mt-2">
            <button
              onClick={handleEditToggle}
              className="text-blue-600 font-medium text-base px-4 py-1 rounded-lg border border-blue-300"
            >
              Edit
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default EditableMessage;
