const API_URL = "http://127.0.0.1:8000/api/equipment/";

// GET Equipment
export const getEquipment = async () => {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Failed to fetch equipment");
    }

    const data = await response.json();

    return Array.isArray(data) ? data : data.results || [];

  } catch (error) {
    console.error("GET API Error:", error);
    throw error;
  }
};

export const addEquipment = async (equipmentData) => {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(equipmentData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(JSON.stringify(errorData));
    }

    return await response.json();

  } catch (error) {
    console.error("POST API Error:", error);
    throw error;
  }
};

export const updateEquipment = async (id, equipmentData) => {
  try {
    const response = await fetch(`${API_URL}${id}/`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(equipmentData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(JSON.stringify(errorData));
    }

    return await response.json();

  } catch (error) {
    console.error("UPDATE API Error:", error);
    throw error;
  }
};
export const deleteEquipment = async (id) => {
  try {
    const response = await fetch(`${API_URL}${id}/`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Failed to delete equipment");
    }

    return true;

  } catch (error) {
    console.error("DELETE API Error:", error);
    throw error;
  }
};