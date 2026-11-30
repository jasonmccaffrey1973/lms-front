import { renderToStaticMarkup } from "react-dom/server"
import { beforeEach, describe, expect, it, vi } from "vitest"

const { mockedUseQuery } = vi.hoisted(() => ({
  mockedUseQuery: vi.fn(),
}))

vi.mock("@apollo/client/react", () => ({
  useQuery: mockedUseQuery,
}))

import { USER_GQL, useUserQuery } from "./useUsersQueries"

describe("useUserQuery", () => {
  beforeEach(() => {
    mockedUseQuery.mockReset()
  })

  it("queries a user by ID and returns the user with activities", () => {
    const user = {
      id: "user-1",
      name: "Ada User",
      username: "ada",
      email: "ada@example.com",
      email_verified_at: null,
      two_factor_confirmed_at: null,
      created_at: "2026-01-01T00:00:00Z",
      updated_at: "2026-01-02T00:00:00Z",
      activities: [],
    }
    const error = new Error("query failed")
    const refetch = vi.fn()
    mockedUseQuery.mockReturnValue({ data: { user }, loading: false, error, refetch })

    const result = renderHookHarness("user-1")

    expect(mockedUseQuery).toHaveBeenCalledWith(USER_GQL, {
      variables: { id: "user-1" },
      skip: false,
      fetchPolicy: "cache-and-network",
    })
    expect(result).toEqual({ user, loading: false, error, refetch })
  })

  it("skips the query and returns null when no user ID is available", () => {
    const refetch = vi.fn()
    mockedUseQuery.mockReturnValue({ data: undefined, loading: false, error: undefined, refetch })

    const result = renderHookHarness(undefined)

    expect(mockedUseQuery).toHaveBeenCalledWith(USER_GQL, {
      variables: { id: "" },
      skip: true,
      fetchPolicy: "cache-and-network",
    })
    expect(result).toEqual({ user: null, loading: false, error: undefined, refetch })
  })
})

const renderHookHarness = (userId: string | undefined) => {
  let result!: ReturnType<typeof useUserQuery>
  const Harness = () => {
    result = useUserQuery(userId)
    return null
  }

  renderToStaticMarkup(<Harness />)
  return result
}
