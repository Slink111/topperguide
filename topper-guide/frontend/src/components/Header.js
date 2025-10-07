import React from 'react';

const Header = ({ selectedBoard, onBoardSelect }) => {
  const boards = ['CBSE', 'ICSE'];

  return (
    <header className="header">
      <div className="container header-content">
        <h1 className="logo">Topper Guide</h1>
        <div className="board-selector">
          {boards.map((board) => (
            <button
              key={board}
              className={`board-btn ${selectedBoard === board ? 'active' : ''}`}
              onClick={() => onBoardSelect(board)}
            >
              {board}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;