import React, { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Box,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import LoadingSpinner from "../components/LoadingSpinner";

function Dashboard() {
  const navigate = useNavigate();
  const [lessons, setLessons] = useState([]);
  const [miniTest, setMiniTest] = useState([]);
  const [showTest, setShowTest] = useState(false);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [score, setScore] = useState(null);

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/");
      return;
    }

    axios
      .get("http://localhost:5000/lessons", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setLessons(res.data))
      .catch((err) => {
        setError("Session expired. Please log in again.");
        localStorage.removeItem("token");
        navigate("/");
      })
      .finally(() => setLoading(false));
  }, [token, navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const startTest = () => {
    setScore(null); // Reset score when starting test
    axios
      .get("http://localhost:5000/mini-test", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setMiniTest(res.data);
        setShowTest(true);
      });
  };

  const handleChange = (qid, value) => {
    setAnswers({ ...answers, [qid]: value });
  };

  const handleSubmitTest = () => {
    const allAnswered = miniTest.every((q) => answers[q.id]);
    if (!allAnswered) {
      alert("Please answer all questions before submitting.");
      return;
    }

    axios
      .post(
        "http://localhost:5000/mini-test/submit",
        { answers },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      .then((res) => {
        const { score, total } = res.data;
        setScore({ correct: score, total });
        setShowTest(false);
        setAnswers({});
      });
  };

  if (loading) return <LoadingSpinner />;

  if (error) {
    return (
      <Container sx={{ mt: 4 }}>
        <Typography variant="h6" color="error">
          {error}
        </Typography>
      </Container>
    );
  }

  return (
    <Container sx={{ mt: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Typography variant="h4">SMART IELTS Dashboard</Typography>
        <Button variant="outlined" color="error" onClick={handleLogout}>
          Logout
        </Button>
      </Box>

      {!showTest ? (
        <>
          <Typography variant="h5" sx={{ mt: 4 }}>
            Available Video Lessons
          </Typography>

          {lessons.length === 0 ? (
            <Typography>No lessons available.</Typography>
          ) : (
            <Grid container spacing={2} sx={{ mt: 2 }}>
              {lessons.map((lesson) => (
                <Grid item xs={12} sm={6} md={4} key={lesson.id}>
                  <Card>
                    <CardContent>
                      <Typography variant="body1">{lesson.title}</Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}

          <Button
            variant="contained"
            color="primary"
            sx={{ mt: 4 }}
            onClick={startTest}
          >
            Start Mini Test
          </Button>

          {score && (
            <Box sx={{ mt: 4 }}>
              <Typography variant="h6" color="primary">
                Your Score: {score.correct} / {score.total}
              </Typography>
            </Box>
          )}
        </>
      ) : (
        <>
          <Typography variant="h5" sx={{ mt: 4, mb: 2 }}>
            Mini Test
          </Typography>

          {miniTest.map((q) => (
            <Box key={q.id} sx={{ mb: 3 }}>
              <Typography variant="body1">{q.question}</Typography>
              {q.options.map((opt, idx) => (
                <Button
                  key={idx}
                  variant={answers[q.id] === opt ? "contained" : "outlined"}
                  onClick={() => handleChange(q.id, opt)}
                  sx={{ m: 0.5 }}
                >
                  {opt}
                </Button>
              ))}
            </Box>
          ))}

          <Button
            variant="contained"
            color="success"
            onClick={handleSubmitTest}
          >
            Submit Answers
          </Button>
        </>
      )}
    </Container>
  );
}

export default Dashboard;
