import { useEffect, useState } from "react";

function HandleData() {
  type FoodType = "pata" | "pizza" | "other"

  interface Adatok {
    id: number
    name: string
    price: number
    calories: number
    onStock: boolean
    foodType: FoodType
    rating: number
  }

  const [post, setPost] = useState<Adatok[]>([])
  const [error, setError] = useState("")
  const [updateError, setUpdateError] = useState("")
  const [loading, setLoading] = useState(true)
  const api = "http://localhost:3000/etterem"

  const [updatingIds, setUpdatingIds] = useState<number[]>([])

  useEffect(() => {
    const GetData = async () => {
      try {
        const response = await fetch(api)

        if (!response.ok) {
          throw new Error("Error durring fetch");
        }
        const data: Adatok[] = await response.json()
        setPost(data)
      } catch (error) {
        console.log(error)
        setError(error instanceof Error ? error.message : "Unknown error")
      } finally {
        setLoading(false)
      }
    };
    GetData();
  }, []);

  if (loading) {
    return <>Loading data...</>
  }

  if (error) {
    return (
      <>
        <p>There is an error: {error}</p>
      </>
    )
  }

  async function ArNoveles(item: Adatok) {
    setUpdatingIds((currentIds) => [...currentIds, item.id])
    setUpdateError("");

    try {
      const response = await fetch(`${api}/${item.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ price: item.price + 100 }),
      });

      if (!response.ok) {
        throw new Error("Error updating price")
      }

      setPost((currentPost) =>
        currentPost.map((currentItem) =>
          currentItem.id === item.id
            ? { ...currentItem, price: item.price + 100 }
            : currentItem,
        ),
      );
    } catch (error) {
      setUpdateError(error instanceof Error ? error.message : "Unknown error")
    } finally {
      setUpdatingIds((currentIds) => currentIds.filter((id) => id !== item.id))
    }
  }

  async function KaloraiNulla(item: Adatok) {
    setUpdatingIds((currentIds) => [...currentIds, item.id])
    setUpdateError("");

    try {
      const response = await fetch(`${api}/${item.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ calories: (item.calories = 0) })
      })

      if (!response.ok) {
        throw new Error("Error updating price")
      }

      setPost((currentPost) =>
        currentPost.map((currentItem) =>
          currentItem.id === item.id? { ...currentItem, calories: (item.calories = 0) }: currentItem,
        )
      );
    } catch (error) {
      setUpdateError(error instanceof Error ? error.message : "Unknown error")
    } finally {
      setUpdatingIds((currentIds) => currentIds.filter((id) => id !== item.id))
    }
  }

  async function RatingFive(item: Adatok) {
    setUpdatingIds((currentIds) => [...currentIds, item.id])
    setUpdateError("")

    try {
      const response = await fetch(`${api}/${item.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rating: (item.rating = 5) }),
      })

      if (!response.ok) {
        throw new Error("Error durring update")
      }

      setPost((currentPost) =>
        currentPost.map((currentItem) =>currentItem.id === item.id? { ...currentItem, rating: (item.rating = 5) }: currentItem,
        )
      );
    } catch (error) {
      setUpdateError(error instanceof Error ? error.message : "Unknown error")
    } finally {
      setUpdatingIds((currentIds) => currentIds.filter((id) => id !== item.id))
    }
  }

  return (
    <main className="container py-4">
      <h3 className="mb-4">Adatok</h3>
      {updateError && <div className="alert alert-danger" role="alert">{updateError}</div>}

      <div className="row g-3">
        {post.map((item) => (
          <div key={item.id} className="col-sm-6">
            <article className="card h-100">
              <div className="card-body">
                <h4 className="card-title">{item.name}</h4>
                <p className="card-text">Ár: {item.price}</p>
                <p className="card-text">Kalória: {item.calories}</p>
                <p className="card-text">Értékelés: {item.rating}</p>
                <div className="d-grid gap-2 mt-3">
                  <button
                    onClick={() => ArNoveles(item)}
                    disabled={updatingIds.includes(item.id)}
                    className="btn btn-primary"
                  >
                    ar noveles
                  </button>
                  <button
                    onClick={() => KaloraiNulla(item)}
                    disabled={updatingIds.includes(item.id)}
                    className="btn btn-outline-primary"
                  >
                    Kaloria nullazas
                  </button>
                  <button
                    onClick={() => RatingFive(item)}
                    disabled={updatingIds.includes(item.id)}
                    className="btn btn-outline-primary"
                  >
                    rating 5 re
                  </button>
                </div>
              </div>
            </article>
          </div>
        ))}
      </div>
    </main>
  );
}

export default HandleData
