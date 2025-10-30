function Num({ label, onClick }) {
  return (
    <>
      <button
        onClick={() => onClick(label)}
        className="  text-white font-bold py-3 px-5 rounded-lg hover:bg-gray-600 transition-all"
      >
        {label}
      </button>
    </>
  );
}

export default Num;
