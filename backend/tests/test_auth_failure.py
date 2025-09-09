import pytest


@pytest.mark.asyncio
async def test_login_failure(client):
    r = await client.post('/login', json={"email": "none@x.com", "password": "nope"})
    assert r.status_code == 401