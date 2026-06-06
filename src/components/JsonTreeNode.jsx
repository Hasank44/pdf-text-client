import { memo, useEffect, useState, } from "react";
import { FiChevronRight, FiChevronDown, } from "react-icons/fi";

const JsonTreeNode = ({ nodeKey, value, level = 0, forceCollapse, }) => {
    const [open, setOpen] = useState(level < 2);
    useEffect(() => {
        if (forceCollapse !== undefined) {
            setOpen(!forceCollapse);
        }
    }, [forceCollapse]);
    const isObject = typeof value === "object" && value !== null;

    if (!isObject) {
        return (
            <div style={{ paddingLeft: level * 20, }} className="py-1">
                <span className="text-blue-400"> {nodeKey}</span>
                <span className="mx-2 text-slate-500"> : </span>
                <span className="text-emerald-400">
                    {JSON.stringify( value )}
                </span>
            </div>
        );
    };

    return (
        <div>
            <button
                onClick={() => setOpen(!open)}
                style={{ paddingLeft: level * 20, }}
                className="flex items-center gap-2 py-1 text-left"
            >
                {open ? ( <FiChevronDown /> ) : ( <FiChevronRight /> )}
                <span className="text-blue-400"> {nodeKey} </span>
            </button>

            {open && Object.entries( value ).map(( [ childKey, childValue, ] ) => (
                        <JsonTreeNode key={ childKey }
                            nodeKey={ childKey }
                            value={ childValue }
                            level={ level + 1 }
                        />
                    )
                )}
        </div>
    );
};

export default memo(
    JsonTreeNode
);