const MyFooter = () => (
  <footer className="w-full mt-2 flex justify-center">
    <div
      className="
        fantasy-footer
        text-center
        px-6 py-3
        rounded-full
      "
    >
      <span className="fantasy-footer-text">
        <strong>Joseline De Souza</strong> for EPICODE ©{" "}
        {new Date().getFullYear()}
      </span>
    </div>
  </footer>
);

export default MyFooter;
