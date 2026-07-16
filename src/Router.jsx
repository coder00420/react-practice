import { useEffect, useState } from "react";

export const useRout = () => {
    const [path, setPath] = useState(window.location.pathname)

    useEffect(() => {
        const onPathChange = () => {
            setPath(window.location.pathname)
        }

        window.addEventListener('popstate', onPathChange)

        return () => {
            window.removeEventListener('popstate', onPathChange)
        }
    }, [])

    return path
}

const Router = (props) => {
    const { routs } = props
    const path = useRout()
    const Rout = routs[path] ?? routs['*']

    return <Rout />
}

export default Router