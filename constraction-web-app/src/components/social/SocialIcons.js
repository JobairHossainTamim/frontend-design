import Link from "next/link";
import {
  RiFacebookFill,
  RiYoutubeFill,
  RiTwitterXFill,
  RiInstagramFill,
} from "react-icons/ri";

const socialLinks = [
  {
    icon: <RiFacebookFill />,
    link: "https://www.facebook.com/",
  },
  {
    icon: <RiYoutubeFill />,
    link: "https://www.youtube.com/",
  },
  {
    icon: <RiTwitterXFill />,
    link: "https://twitter.com/",
  },
  {
    icon: <RiInstagramFill />,
    link: "https://www.instagram.com/",
  },
];
const SocialIcons = ({ containerStyles, iconStyles }) => {
  return (
    <div className={`${containerStyles}`}>
      {socialLinks.map((item, index) => {
        return (
          <Link href={item.link} key={index} className={`${iconStyles}`}>
            {item.icon}
          </Link>
        );
      })}
    </div>
  );
};

export default SocialIcons;
