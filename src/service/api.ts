const base_url = "http://192.168.0.100:8080/api"

interface ApiResponse<T> {
    status: boolean,
    mensagem: string,
    data?: T
}

async function post<T>(path: string, body?: string): Promise<ApiResponse<T>> {
    const response = await fetch(base_url.concat(path), {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body
    })

    if (!response.ok) {
        let mensagem = "Erro desconhecido!"
        const data = await response.json()
        mensagem = data["mensagem"];
        return { status: false, mensagem }
    }

    return await response.json()
}

async function get<T>(path: string): Promise<ApiResponse<T>> {
    const response = await fetch(base_url.concat(path), {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        },
    })

    if (!response.ok) {
        let mensagem = "Erro desconhecido!"
        const data = await response.json()
        mensagem = data["mensagem"];
        return { status: false, mensagem }
    }

    return await response.json()
}

export const api = {
    post,
    get
}