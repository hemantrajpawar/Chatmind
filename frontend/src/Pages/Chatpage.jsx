import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Chatbox from "../components/Chatbox";
import MyChats from "../components/MyChats";
import SideDrawer from "../components/miscellaneous/SideDrawer";
import { ChatState } from "../Context/ChatProvider";
import MetaData from "../components/layouts/MetaData/Metadata";

import "./Chatpage.css";

const Chatpage = () => {
  const [fetchAgain, setFetchAgain] = useState(false);
  const { user } = ChatState();

  return (
    <div className="chatpage">
      <MetaData title="Explore ChatMind" />
      {user && <SideDrawer />}

      <motion.main 
        className="chatpage-content"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <AnimatePresence mode="wait">
          {user && <MyChats fetchAgain={fetchAgain} />}
        </AnimatePresence>
        
        {user && (
          <Chatbox
            fetchAgain={fetchAgain}
            setFetchAgain={setFetchAgain}
          />
        )}
      </motion.main>
    </div>
  );
};

export default Chatpage;