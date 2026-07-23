import { useEffect, useState } from "react";
import axios from "axios";

function useContinueReading() {
  const [reading, setReading] = useState(null);

  useEffect(() => {
    loadContinueReading();
  }, []);

  const loadContinueReading = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/continue-reading",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setReading(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  return {
    reading,
  };
}

export default useContinueReading;