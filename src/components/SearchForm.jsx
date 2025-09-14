const SearchForm = ({ city, setCity, handleSubmit, loading }) => (
  <form onSubmit={handleSubmit} className="mb-4 flex justify-center">
    <div className="flex w-full max-w-md">
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city....(Ex: Delhi,India)"
        className="flex-1 py-2 px-3 rounded-l-md bg-white/80 backdrop-blur-sm 
                   focus:outline-none text-gray-800 placeholder-gray-500"
      />
      <button
        type="submit"
        disabled={loading}
        className="bg-blue-500 text-white px-5 rounded-r-md"
      >
        {loading ? "..." : "Search"}
      </button>
    </div>
  </form>
);

export default SearchForm;