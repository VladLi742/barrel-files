export const usedMethod = () => {
    console.log('usedMethod!')
}

export const notUsedMethod = () => {
    console.log('NOTusedMethod!')
}

const FakeReact = {
    usedMethod,
    notUsedMethod,
}

export default FakeReact;
