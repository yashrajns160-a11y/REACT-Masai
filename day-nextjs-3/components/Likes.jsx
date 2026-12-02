import { resolve } from "styled-jsx/css"

export default async function Likes() {

    await new Promise((resolve) => setTimeout(resolve, 4000));
    return <div>2k Likes</div>
}