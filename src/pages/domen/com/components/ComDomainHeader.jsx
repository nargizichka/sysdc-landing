import DomainHeader from "../../components/DomainHeader";

const title = () => (
  <span>
    <span className="text-custom-pink">COM</span> domenlarini ro'yxatdan
    o'tkazish
  </span>
);

const ComDomainHeader = () => <DomainHeader title={title()} />;

export default ComDomainHeader;
