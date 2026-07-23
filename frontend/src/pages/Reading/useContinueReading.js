import axios from "axios";

function useContinueReading() {

  const saveContinueReading = async (verse) => {

    try {

      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:5000/api/continue-reading",
        {
          book: verse.book,
          chapter: verse.chapter,
          verse: verse.verse,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

    } catch (err) {

      console.log(err);

    }

  };

  return {
    saveContinueReading,
  };
}

export default useContinueReading;