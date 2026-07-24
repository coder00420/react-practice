import { useEffect, useState } from "react";
import { BASE_URL } from "../../shared/constants";

const getCurrentPath = () => {
    const pathname = location.pathname

    return pathname.startsWith(BASE_URL)
        ? pathname.slice(BASE_URL.length - 1) || '/'
        : pathname
}

const matchPath = (path, rout) => {
    const pathParts = path.split('/')
    const routParts = rout.split('/')

    if (pathParts.length !== routParts.length) return null

    const params = {}

    for (let i = 0; i < routParts.length; i++) {
        if (routParts[i].startsWith(':')) {
            const paramName = routParts[i].slice(1)

            params[paramName] = pathParts[i]
        } else if (routParts[i] !== pathParts[i]) return null
    }

    return params
}

export const useRout = () => {
    const [path, setPath] = useState(getCurrentPath())

    useEffect(() => {
        const onPathChange = () => {
            setPath(getCurrentPath())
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
    
    for (const rout in routs) {
        const params = matchPath(path, rout)

        if (params) {
            const Page = routs[rout]
            return <Page params={params}/>
        }
    }

    const NotFound = routs['*']

    return <NotFound />
}

export default Router