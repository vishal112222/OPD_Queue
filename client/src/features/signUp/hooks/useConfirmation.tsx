import { useNavigate } from "react-router-dom";

export const useConfirmation = () => {
  const navigate = useNavigate();

  const sendEmailAndNavigate = async () => {
    navigate("/Login");
  };

  const navigation = async (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/Login");
  };

  return {
    sendEmailAndNavigate,
    navigation,
  };
};

export default useConfirmation;
