export default function Section3() {
    const left = [
        { name: "BARCODE IN (COM1)", message: "-", code: 0 },
        { name: "BARCODE OUT (COM1)", message: "-", code: 0},
        { name: "SERVER PUSAT", message: "ok", code: 1 },
    ]

    const right = [
        { name: "DISPLAY IN (COM1)", message: "-", code: 0 },
        { name: "DISPLAY OUT (COM1)", message: "-", code: 0},
    ]

    const textColors = ["text-gray-600", "text-green-600", "text-blue-600", "text-red-600", "text-yellow-600"]
    const bgColors = ["bg-gray-600/5", "bg-green-600/5", "bg-blue-600/5", "bg-red-600/5", "bg-yellow-600/5"]

    return (
        <div className="flex gap-4">
            <div className="bg-white w-full rounded-xl outline outline-black/5 flex gap-12">
                <div className="w-1/4">
                    <div className="p-4">
                        <ul className="flex flex-col gap-2">
                            { left.map((item, id) => {
                                const color = textColors[item.code]
                                const background = bgColors[item.code]
                                return (
                                    <li key={`device_${id}`}>
                                        <div className="flex w-full items-center justify-between">
                                            <p className="font-medium text-black dark:text-white">{item.name}</p>
                                            <div className={`${background} px-3 py-1 justify-items-start rounded ${color}`}>
                                                <p className="font-medium text-sm">{item.message}</p>
                                            </div>
                                        </div>
                                    </li>
                                )
                            }) }
                        </ul>
                    </div>
                </div>
                <div className="">
                    <div className="p-4">
                        <ul className="flex flex-col gap-2">
                            { right.map((item, id) => {
                                const color = textColors[item.code]
                                const background = bgColors[item.code]
                                return (
                                    <li key={`device_${id}`}>
                                        <div className="flex w-full items-center justify-between">
                                            <p className="font-medium text-black dark:text-white">{item.name}</p>
                                            <div className={`${background} px-3 py-1 rounded ${color}`}>
                                                <p className="font-medium text-sm">{item.message}</p>
                                            </div>
                                        </div>
                                    </li>
                                )
                            }) }
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}