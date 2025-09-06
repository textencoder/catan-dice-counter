import { Button } from "@chakra-ui/react"

export default function ButtonContainer() {
    const items = ["u", 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

    function handleClick(item) {
        console.log(item)
    }

    return (
        <div className="button-container">
            {items.map(item => {
                return (
                    <button key={item} onClick={() => handleClick(item)}>
                        {item}
                     </button>   
                )
            })}
        </div>
    )
}