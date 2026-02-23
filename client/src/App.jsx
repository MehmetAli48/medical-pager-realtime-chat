import React, { useState, useEffect, useRef } from "react";
import { StreamChat } from "stream-chat";
import { Chat } from "stream-chat-react";
import Cookies from "universal-cookie";
import "./App.css";
import "stream-chat-react/dist/css/v2/index.css";

import { ChannelListContainer, ChannelContainer, Auth } from "./components";

const cookies = new Cookies();
const apiKey = "Your Stream API Key here"; // 🔥 kendi API anahtarınızı buraya ekleyin
const client = StreamChat.getInstance(apiKey);



const App = () => {

const [isCreating, setIsCreating] = useState(false);
const [isEditing, setIsEditing] = useState(false);
const [createType, setCreateType] = useState("team");



  const [clientReady, setClientReady] = useState(false);
  const hasConnected = useRef(false); // 🔥 kritik satır

  const authToken = cookies.get("token");
  const userId = cookies.get("userId");

  useEffect(() => {
    const init = async () => {
      if (!authToken || hasConnected.current) return;

      hasConnected.current = true; // 🔥 bir daha çalışmasını engeller

     await client.connectUser(
  {
    id: cookies.get("userId"),
    name: cookies.get("username"),
    fullName: cookies.get("fullName"),
    phoneNumber: cookies.get("phoneNumber"),
  },
  cookies.get("token")
);

      setClientReady(true);
    };

    init();
  }, [authToken, userId]);

  if (!authToken) return <Auth />;
  if (!clientReady) return <div>Loading...</div>;

  return (
    <div className="app__wrapper">
      <Chat client={client} theme="team light">
        <ChannelListContainer 
          isCreating={isCreating}
  setIsCreating={setIsCreating}
  isEditing={isEditing}
  setIsEditing={setIsEditing}
  createType={createType}
  setCreateType={setCreateType}
        />
        <ChannelContainer
  isCreating={isCreating}
  setIsCreating={setIsCreating}
  isEditing={isEditing}
  setIsEditing={setIsEditing}
  createType={createType}
  setCreateType={setCreateType}
/>
        
      </Chat>
    </div>
  );
};

export default App;