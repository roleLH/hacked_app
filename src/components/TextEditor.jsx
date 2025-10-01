import React, { useRef, useEffect, useState } from 'react';

const TextEditor = () => {
  const editorRef = useRef(null);

  // 处理点击事件，移动光标到点击位置
  const handleClick = (e) => {
    if (!editorRef.current) return;

    // 获取点击位置的节点和偏移量
    // 注：这里简化处理，实际需更精确计算点击在文本中的位置
    const targetNode = e.target;
    const offset = getClickOffset(targetNode, e.clientX, e.clientY);
    const range = document.createRange();
    range.setStart(targetNode, offset);
    range.setEnd(targetNode, offset);
    // 设置选区范围（光标位置）
  };

  // 计算点击位置在文本节点中的偏移量（简化版）
  const getClickOffset = (node, x, y) => {
    // 仅处理文本节点
    if (node.nodeType !== Node.TEXT_NODE) {
      // 如果点击的是元素节点，默认光标放在末尾
      return node.textContent.length;
    }

    // 创建临时元素计算文本宽度，确定点击位置对应的字符索引
    const tempDiv = document.createElement('div');
    tempDiv.style.position = 'absolute';
    tempDiv.style.visibility = 'hidden';
    tempDiv.style.font = getComputedStyle(node.parentElement).font;
    document.body.appendChild(tempDiv);

    const text = node.textContent;
    let offset = 0;
    let width = 0;

    // 逐个字符计算宽度，找到点击位置对应的偏移量
    for (let i = 0; i < text.length; i++) {
      tempDiv.textContent = text.substring(0, i + 1);
      const newWidth = tempDiv.offsetWidth;
      // 点击位置的X坐标在当前字符宽度范围内
      if (x <= node.getBoundingClientRect().left + newWidth) {
        offset = i;
        break;
      }
      width = newWidth;
      offset = i + 1; // 超出最后一个字符，放在末尾
    }

    document.body.removeChild(tempDiv);
    return offset;
  };


  return (
    <div
      ref={editorRef}
      // contentEditable
      onClick={handleClick}
      style={{
        border: '1px solid #ccc',
        minHeight: '100px',
        padding: '10px',
        fontSize: '16px',
        lineHeight: '1.5',
        
      }}
      dangerouslySetInnerHTML={{ __html: "Sdfsdfsdfd" }} // 用于显示HTML内容（如换行）
    />
  );
};

export default TextEditor;