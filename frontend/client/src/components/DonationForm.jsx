import { useState } from "react";
import { toast } from "react-toastify";
import api from "../api";

const DonationForm = ({ onDonationAdded }) => {
  const [formData, setFormData] = useState({
    foodType: "",
    quantity: "",
    expiryTime: "",
    pickupLocation: "",
    preferredOption: "NGO Pickup"
  });
  const [loading, setLoading] = useState(false);

  // Get restaurant info from localStorage
  const restaurant = JSON.parse(localStorage.getItem("user") || "{}");

  // Pre-fill pickup location with restaurant address if available
  useState(() => {
    if (restaurant && restaurant.address) {
      setFormData(prev => ({
        ...prev,
        pickupLocation: restaurant.address
      }));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await api.post("/donations/create", formData);

      toast.success("Donation added successfully!");
      setFormData({
        foodType: "",
        quantity: "",
        expiryTime: "",
        pickupLocation: restaurant.address || "",
        preferredOption: "NGO Pickup"
      });
      
      // Notify parent component
      if (onDonationAdded) {
        onDonationAdded(response.data.donation);
      }
    } catch (error) {
      console.error("Error adding donation:", error);
      toast.error(error.response?.data?.message || "Failed to add donation");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold text-green-600 mb-4">Add New Donation</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="foodType">
            Food Type
          </label>
          <input
            type="text"
            id="foodType"
            name="foodType"
            value={formData.foodType}
            onChange={handleChange}
            placeholder="e.g., Rice, Bread, Curry"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            required
          />
        </div>
        
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="quantity">
            Quantity
          </label>
          <input
            type="text"
            id="quantity"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            placeholder="e.g., 5 servings, 2kg"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            required
          />
        </div>
        
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="expiryTime">
            Expiry Time
          </label>
          <input
            type="datetime-local"
            id="expiryTime"
            name="expiryTime"
            value={formData.expiryTime}
            onChange={handleChange}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            required
          />
        </div>
        
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="pickupLocation">
            Pickup Location
          </label>
          <input
            type="text"
            id="pickupLocation"
            name="pickupLocation"
            value={formData.pickupLocation}
            onChange={handleChange}
            placeholder="Full address"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            required
          />
        </div>
        
        <div className="mb-6">
          <label className="block text-gray-700 text-sm font-bold mb-2">
            Preferred Option
          </label>
          <div className="flex items-center space-x-4">
            <label className="inline-flex items-center">
              <input
                type="radio"
                name="preferredOption"
                value="NGO Pickup"
                checked={formData.preferredOption === "NGO Pickup"}
                onChange={handleChange}
                className="form-radio h-4 w-4 text-green-600"
              />
              <span className="ml-2 text-gray-700">NGO Pickup</span>
            </label>
            <label className="inline-flex items-center">
              <input
                type="radio"
                name="preferredOption"
                value="Restaurant Delivery"
                checked={formData.preferredOption === "Restaurant Delivery"}
                onChange={handleChange}
                className="form-radio h-4 w-4 text-green-600"
              />
              <span className="ml-2 text-gray-700">Restaurant Delivery</span>
            </label>
          </div>
        </div>
        
        <div className="flex items-center justify-end">
          <button
            type="submit"
            disabled={loading}
            className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline transition duration-150 ease-in-out"
          >
            {loading ? "Adding..." : "Add Donation"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default DonationForm;