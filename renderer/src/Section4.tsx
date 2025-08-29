export default function Section4() {
    const left = [
        { name: "Saldo Kartu", message: "373450", code: 0 },
        { name: "Process Time", message: "153ms", code: 0},
        { name: "Transaction", message: "T12", code: 1 },
    ]

    return (
        <div className="bg-white w-full rounded-xl outline outline-black/5">
            <div className="w-1/4">
                    <div className="p-4">
                        <ul className="flex flex-col gap-2">
                            { left.map((item, id) => {
                                return (
                                    <li key={`device_${id}`}>
                                        <div className="w-full flex">
                                            <p className="text-sm ">{item.name}</p>
                                            <p className="text-sm">: {item.message}</p>
                                        </div>
                                    </li>
                                )
                            }) }
                        </ul>
                    </div>
                </div>
        </div>
    )
}