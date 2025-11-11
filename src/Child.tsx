import FakeReact from "./fakeReact";

const Child = () => {
    FakeReact.usedMethod();
    return <div>Child Component</div>
}

export default Child;
