require "test_helper"

class PagesControllerTest < ActionDispatch::IntegrationTest
  test "should get landing" do
    get root_url
    assert_response :success
  end

  test "should get playground" do
    get playground_url
    assert_response :success
  end
end
