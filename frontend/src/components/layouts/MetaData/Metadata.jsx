import { Helmet } from "react-helmet-async";

const MetaData = ({ title }) => {
  return (
    <Helmet>
      <title>{title ? `${title} | ChatMind` : "ChatMind"}</title>
    </Helmet>
  );
};

export default MetaData;