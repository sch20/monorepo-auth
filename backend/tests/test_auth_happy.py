import pytest


@pytest.mark.asyncio
async def test_register_login_reset_flow(client):
# register
    r = await client.post('/register', json={"email": "a@b.com", "password": "password123"})
    assert r.status_code == 200
# login
    r = await client.post('/login', json={"email": "a@b.com", "password": "password123"})
    assert r.status_code == 200
    token = r.json()['access_token']
    assert token