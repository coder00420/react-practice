import { useEffect, useState } from "react";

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