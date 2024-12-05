import SignInForm from "../forms/SignInForm";

const LoginModal = () => {
  return (
    <div className="fixed inset-0 flex justify-center items-center bg-black z-50 bg-opacity-50">
      <div className="bg-white max-md mx-auto rounded-lg relative max-h-[85vh] overflow-y-auto mt-[70px] sm:mt-[100px]">
        <SignInForm />
      </div>
    </div>
  );
};

export default LoginModal;
