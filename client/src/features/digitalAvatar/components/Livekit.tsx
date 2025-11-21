import { useEffect } from "react";
import useDigitalAvatar from "../useDigitalAvatar";

const Livekit = () => {
  const { connectToLiveKit, disconnectFromLiveKit } = useDigitalAvatar();

  useEffect(() => {
    connectToLiveKit();
    return () => {
      disconnectFromLiveKit();
    };
  }, [connectToLiveKit, disconnectFromLiveKit]);

  return null;
};

export default Livekit;
