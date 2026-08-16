function Sidebar({ options,onSectionClick }) {
  return (
    <>
      <h1>DevBoard</h1>
      <ul>
        {options.map((opt) => (
          <li key={opt.id} onClick={() => onSectionClick(opt)}>
            {opt.title}
          </li>
        ))}
      </ul>
    </>
  );
}

export default Sidebar;
