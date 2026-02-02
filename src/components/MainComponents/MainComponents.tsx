import Background from "./Background";
import FirstRow from "./FirstRow";
import Header from "./Header";
import SecondRow from "./SecondRow";

export default function MainComponents() {
  return (
    <section className="flex flex-col bg-black">
      <Header />
      <Background>
        <div className="flex mt-[220px] flex-col gap-8 py-8">
          <FirstRow />
          <SecondRow />
        </div>
      </Background>
    </section>
  );
}
